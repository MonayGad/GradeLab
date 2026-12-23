"""Hermes cron script: run GradeLab's nightly grading (grades submissions/inbox with the Hermes agent).

Copy this file into Hermes' scripts folder and set PROJECT to where you cloned GradeLab.
"""
import os
import subprocess
import sys

PROJECT = os.getenv("GRADELAB_HOME", r"C:\path\to\GradeLab")
# Hermes runs cron scripts in a locked-down environment; tell Python where the project's modules are.
env = {k: v for k, v in os.environ.items() if k not in ("PYTHONSAFEPATH", "PYTHONNOUSERSITE", "PYTHONHOME")}
env["PYTHONPATH"] = PROJECT
p = subprocess.run([os.path.join(PROJECT, ".venv", "Scripts", "python.exe"), "-m", "tools.nightly_grading"], cwd=PROJECT, env=env,
                   capture_output=True, text=True, encoding="utf-8", errors="replace")
sys.stdout.write(p.stdout or p.stderr[-800:])
