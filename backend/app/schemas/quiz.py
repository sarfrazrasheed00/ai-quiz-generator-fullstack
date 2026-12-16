from pydantic import BaseModel, Field, model_validator
from typing import Literal


class QuizRequest(BaseModel):
    topic: str = Field(min_length=1)
    difficulty: Literal["beginner", "intermediate", "advanced"]
    questionType: Literal["mcq", "true_false", "descriptive", "mixed"]
    totalQuestions: int = Field(ge=1, le=20)
    instructions: str = ""

    mcqMarks: int = Field(default=1, ge=1, le=100)
    trueFalseMarks: int = Field(default=1, ge=1, le=100)
    descriptiveMarks: int = Field(default=5, ge=1, le=100)


class Question(BaseModel):
    id: int
    type: Literal["mcq", "true_false", "descriptive"]
    question: str
    options: list[str] | None = None
    correctAnswer: str | None = None
    explanation: str
    marks: int = Field(ge=1)

    @model_validator(mode="after")
    def validate_question(self):

        if self.type == "mcq":
            if not self.options or len(self.options) != 4:
                raise ValueError("MCQ must have exactly four options")

            if len(set(self.options)) != 4:
                raise ValueError("MCQ options must be unique")

        elif self.type == "true_false":
            if self.options != ["True", "False"]:
                raise ValueError("True/False options must be True and False")

        elif self.type == "descriptive":
            if self.options is not None or self.correctAnswer is not None:
                raise ValueError(
                    "Descriptive questions cannot have options or a fixed correct answer"
                )

        if self.type != "descriptive":
            if self.correctAnswer not in (self.options or []):
                raise ValueError("Correct answer must match one of the options")        

        return self


class QuizResponse(BaseModel):
    questions: list[Question]

class EvaluationRequest(BaseModel):
    questionId: int
    question: str = Field(min_length=1)
    referenceAnswer: str = Field(min_length=1)
    userAnswer: str = Field(min_length=1)
    maxMarks: int = Field(ge=1)


class EvaluationResponse(BaseModel):
    questionId: int
    earnedMarks: float = Field(ge=0)
    feedback: str
    suggestions: list[str]