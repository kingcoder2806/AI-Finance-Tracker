import os
from dotenv import load_dotenv

load_dotenv()


def get_llm():
    provider = os.getenv("LLM_PROVIDER", "claude").lower()
    if provider == "openai":
        from llm.openai_llm import ask_openai
        return ask_openai
    else:
        from llm.claude import ask_claude
        return ask_claude
