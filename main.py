import os
import json
from fastapi import FastAPI
from pydantic import BaseModel
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()
genai.configure(api_key=os.environ.get("GEMINI_API_KEY"))

app = FastAPI()
model = genai.GenerativeModel("gemini-2.5-flash")

class TravelRequest(BaseModel):
    destination: str
    budget: str
    days: int

@app.post("/api/plan_trip")
async def plan_trip(request: TravelRequest):
    prompt = f"""
    Luo matkasuunnitelma.
    Kohde: {request.destination}
    Budjetti: {request.budget}
    Päivien määrä: {request.days}

    Palauta data tismalleen tässä JSON muodossa:
    {{
        "destination": "Esimerkkikohde",
        "estimated_cost": "Esimerkkihinta",
        "itinerary": [
            {{
                "day": 1,
                "activities": [
                    {{
                        "time": "09:00",
                        "location": "Paikan nimi",
                        "description": "Kuvaus tekemisestä"
                    }}
                ]
            }}
        ]
    }}
    """
    response = model.generate_content(
        prompt,
        generation_config=genai.GenerationConfig(
            response_mime_type="application/json"
        )
    )
    return json.loads(response.text)