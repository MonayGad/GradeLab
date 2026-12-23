"""Send one question to the model and print its reply.

Run from the GradeLab folder:
    .venv\\Scripts\\python tools\\ask_model.py
    .venv\\Scripts\\python tools\\ask_model.py "What is 2+2?"
    .venv\\Scripts\\python tools\\ask_model.py "What is 2+2?" google/gemma-4-26b-a4b-it:free
"""
import os
import sys
import time

import httpx
from dotenv import load_dotenv

# 1. Read the key, the address and the model name from .env
load_dotenv(".env")
base = os.environ["LLM_BASE_URL"]   # https://openrouter.ai/api/v1
key = os.environ["LLM_API_KEY"]     # sk-or-...

# 2. The question and the model can be changed from the command line
question = sys.argv[1] if len(sys.argv) > 1 else "Reply with exactly: PONG"
model = sys.argv[2] if len(sys.argv) > 2 else os.environ["LLM_MODEL"]

print(f"Model   : {model}")
print(f"Question: {question}")

# 3. Send the HTTP request
start = time.time()
response = httpx.post(
    f"{base}/chat/completions",
    headers={"Authorization": f"Bearer {key}"},
    json={
        "model": model,
        "temperature": 0,  # 0 = same answer every time
        "messages": [{"role": "user", "content": question}],
    },
    timeout=90,
)
seconds = time.time() - start

# 4. Print what came back
print(f"Status  : {response.status_code}   ({seconds:.1f}s)")
data = response.json()
if response.status_code == 200:
    print("Reply   :", data["choices"][0]["message"]["content"])
else:
    print("Error   :", data.get("error", data))
