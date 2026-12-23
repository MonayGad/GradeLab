"""One place that talks to the shared LLM (OpenRouter, OpenAI-compatible API).

Every part of the backend that needs the model (quiz generation now, the
LangGraph grader later) calls `chat()` or `chat_json()` from here, so all of
them use the same model, key and temperature from .env.
"""
import asyncio
import json
import os
import re
from pathlib import Path

import httpx
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent.parent / ".env")

BASE_URL = os.getenv("LLM_BASE_URL", "https://openrouter.ai/api/v1")
API_KEY = os.getenv("LLM_API_KEY", "")
MODEL = os.getenv("LLM_MODEL", "nvidia/nemotron-3.5-super-vl:free")
TEMPERATURE = float(os.getenv("LLM_TEMPERATURE", "0"))


class LLMError(RuntimeError):
    pass


BUSY = {429, 500, 502, 503, 504}   # free models are often busy for a moment: wait and try again


async def chat(messages, temperature=None, timeout=120, attempts=4):
    """Send a list of chat messages and return the model's text reply."""
    if not API_KEY or API_KEY.startswith("put-your"):
        raise LLMError("LLM_API_KEY is not set in .env")
    for attempt in range(1, attempts + 1):
        try:
            async with httpx.AsyncClient(timeout=timeout) as client:
                r = await client.post(
                    f"{BASE_URL}/chat/completions",
                    headers={"Authorization": f"Bearer {API_KEY}"},
                    json={"model": MODEL, "temperature": TEMPERATURE if temperature is None else temperature, "messages": messages},
                )
            data = r.json()
        except (httpx.HTTPError, ValueError) as e:
            r, data = None, {"error": {"message": f"{type(e).__name__}: {e}"}}
        status = r.status_code if r is not None else 0
        if status == 200 and data.get("choices"):
            return data["choices"][0]["message"]["content"] or ""
        if (status in BUSY or status == 0) and attempt < attempts:
            await asyncio.sleep(3 * attempt)   # 3s, 6s, 9s
            continue
        raise LLMError(f"{status}: {data.get('error', {}).get('message', data)}")


def extract_json(text):
    """Pull the first JSON object out of a reply, even if the model wrapped it in ``` or prose."""
    fenced = re.search(r"```(?:json)?\s*(\{.*\})\s*```", text, re.S)
    candidate = fenced.group(1) if fenced else text[text.find("{"): text.rfind("}") + 1]
    if not candidate:
        raise LLMError("The model did not return JSON")
    try:
        return json.loads(candidate)
    except json.JSONDecodeError as e:
        raise LLMError(f"The model returned invalid JSON: {e}") from e


async def chat_json(messages, temperature=None, retries=1):
    """Like chat(), but parse the reply as JSON; ask once more if it is not valid."""
    for attempt in range(retries + 1):
        reply = await chat(messages, temperature)
        try:
            return extract_json(reply)
        except LLMError:
            if attempt == retries:
                raise
            messages = messages + [
                {"role": "assistant", "content": reply},
                {"role": "user", "content": "That was not valid JSON. Reply again with ONLY the JSON object."},
            ]
