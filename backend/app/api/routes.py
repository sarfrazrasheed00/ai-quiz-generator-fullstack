from fastapi import APIRouter
from app.services.groq_service import generate_response


router = APIRouter()

@router.get("/health")
def health_check():
    return {"status": "success"}

@router.get("/test-groq")
def test_groq():
    response = generate_response("Explain Python in one sentence.")

    return {"response": response}