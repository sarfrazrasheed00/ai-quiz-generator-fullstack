import json

from fastapi import APIRouter, HTTPException
from groq import APIConnectionError, APIStatusError, RateLimitError
from pydantic import ValidationError
from app.services.groq_service import generate_json_response, generate_response
from app.prompts.quiz_prompt import build_quiz_prompt
from app.prompts.evaluation_prompt import build_evaluation_prompt

from app.schemas.quiz import (
    QuizRequest,
    QuizResponse,
    EvaluationRequest,
    EvaluationResponse
)


router = APIRouter()

@router.get("/health")
def health_check():
    return {"status": "success"}

@router.get("/test-groq")
def test_groq():
    response = generate_response("Explain Python in one sentence.")

    return {"response": response}

@router.post("/generate-quiz", response_model=QuizResponse)
def generate_quiz(request: QuizRequest):

    try:
        prompt = build_quiz_prompt(request)

        response = generate_json_response(prompt)

        quiz_data = json.loads(response)

        marks_mapping = {
            "mcq": request.mcqMarks,
            "true_false": request.trueFalseMarks,
            "descriptive": request.descriptiveMarks
        }

        for question in quiz_data.get("questions", []):
            question_type = question.get("type")

            if question_type in marks_mapping:
                question["marks"] = marks_mapping[question_type]

        quiz = QuizResponse.model_validate(quiz_data)

        if len(quiz.questions) != request.totalQuestions:
            raise ValueError("Incorrect number of generated questions")

        question_ids = [q.id for q in quiz.questions]

        if len(question_ids) != len(set(question_ids)):
            raise ValueError("Duplicate question IDs detected")

        if request.questionType != "mixed":
            for question in quiz.questions:
                if question.type != request.questionType:
                    raise ValueError("Incorrect question type generated")

        return quiz

    except RateLimitError:
        raise HTTPException(
            status_code=429,
            detail="AI rate limit exceeded. Please try again later."
        )

    except APIConnectionError:
        raise HTTPException(
            status_code=503,
            detail="Unable to connect to the AI service."
        )

    except APIStatusError as e:
        print("Groq Status Code:", e.status_code)
        print("Groq Error:", e.body)

        raise HTTPException(
            status_code=502,
            detail="AI service returned an error."
        )

    except (json.JSONDecodeError, ValidationError, ValueError):
        raise HTTPException(
            status_code=502,
            detail="AI generated an invalid quiz. Please try again."
        )

@router.post("/evaluate-answer", response_model=EvaluationResponse)
def evaluate_answer(request: EvaluationRequest):

    try:
        prompt = build_evaluation_prompt(request)

        response = generate_json_response(prompt)

        evaluation_data = json.loads(response)

        evaluation = EvaluationResponse.model_validate(
            evaluation_data
        )

        if evaluation.questionId != request.questionId:
            raise ValueError("Incorrect question ID")

        if evaluation.earnedMarks > request.maxMarks:
            raise ValueError("Earned marks exceed maximum marks")

        return evaluation

    except RateLimitError:
        raise HTTPException(
            status_code=429,
            detail="AI rate limit exceeded. Please try again later."
        )

    except APIConnectionError:
        raise HTTPException(
            status_code=503,
            detail="Unable to connect to the AI service."
        )

    except APIStatusError:
        raise HTTPException(
            status_code=502,
            detail="AI service returned an error."
        )

    except (ValidationError, ValueError):
        raise HTTPException(
            status_code=502,
            detail="AI generated an invalid evaluation. Please try again."
        )