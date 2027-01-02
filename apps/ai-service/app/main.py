from datetime import datetime, timezone
from typing import Any

import httpx
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    openrouter_api_key: str = ""
    openrouter_base_url: str = "https://openrouter.ai/api/v1"
    openrouter_model: str = "openrouter/auto"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()
app = FastAPI(title="VERILINK AI Service", version="0.1.0")


class ExplanationRequest(BaseModel):
    conclusion: str = Field(max_length=500)
    indicators: list[str] = Field(max_length=30)
    unverified: list[str] = Field(default_factory=list, max_length=30)
    limits: list[str] = Field(default_factory=list, max_length=30)


class ExplanationResponse(BaseModel):
    explanation: str
    model: str


@app.post("/explain", response_model=ExplanationResponse)
async def explain(request: ExplanationRequest):
    if not settings.openrouter_api_key:
        raise HTTPException(status_code=503, detail="OpenRouter n'est pas configuré.")

    prompt = (
        "Tu es un assistant de cybersécurité. Reformule en français avec prudence. "
        "Utilise le terme 'semble', distingue les indices, les éléments non vérifiés "
        "et les limites. Ne transforme jamais une absence de détection en garantie.\n"
        f"Conclusion: {request.conclusion}\n"
        f"Indices: {request.indicators}\n"
        f"Non vérifié: {request.unverified}\n"
        f"Limites: {request.limits}"
    )

    payload: dict[str, Any] = {
        "model": settings.openrouter_model,
        "messages": [{"role": "user", "content": prompt}],
        "temperature": 0.2,
    }
    headers = {
        "Authorization": f"Bearer {settings.openrouter_api_key}",
        "Content-Type": "application/json",
    }

    try:
        async with httpx.AsyncClient(timeout=30) as client:
            response = await client.post(
                f"{settings.openrouter_base_url.rstrip('/')}/chat/completions",
                headers=headers,
                json=payload,
            )
            response.raise_for_status()
            data = response.json()
    except httpx.HTTPError as exc:
        raise HTTPException(status_code=502, detail="OpenRouter est indisponible.") from exc

    content = data.get("choices", [{}])[0].get("message", {}).get("content")
    if not isinstance(content, str) or not content.strip():
        raise HTTPException(status_code=502, detail="Réponse LLM invalide.")
    return {"explanation": content.strip(), "model": settings.openrouter_model}


@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "verilink-ai",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
