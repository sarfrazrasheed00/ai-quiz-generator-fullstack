from app.schemas.quiz import QuizRequest


def build_quiz_prompt(request: QuizRequest) -> str:

    return f"""
You are an expert quiz generator.

Generate a quiz based on the following requirements:

Topic: {request.topic}
Difficulty: {request.difficulty}
Question Type: {request.questionType}
Total Questions: {request.totalQuestions}
Additional Instructions: {request.instructions or "None"}

Rules:
- Generate exactly {request.totalQuestions} questions.
- Match the requested topic and difficulty.
- Avoid duplicate or ambiguous questions.
- MCQ questions must have four options and one correct answer.
- True/False questions must have two options: True and False.
- Descriptive questions must include a reference answer.
- For mixed quizzes, distribute questions across all three types
  as evenly as possible.
  - Each MCQ question carries {request.mcqMarks} marks.
- Each True/False question carries {request.trueFalseMarks} marks.
- Each descriptive question carries {request.descriptiveMarks} marks.
- Strictly follow the configured marks for each question type.
- Include an explanation for every question.
- The type field must be exactly one of: "mcq", "true_false", "descriptive".
- Never use "true/false", "true-false", "MCQ" or other variations.
- For True/False questions, always use "true_false" as the type.
- The value "mixed" is a quiz configuration type, not an individual question type.

Return only a valid JSON object with the following structure:

{{
    "questions": [
        {{
            "id": 1,
            "type": "mcq",
            "question": "Question text",
            "options": ["Option A", "Option B", "Option C", "Option D"],
            "correctAnswer": "Option B",
            "explanation": "Answer explanation",
            "marks": {request.mcqMarks}
        }}
    ]
}}

For descriptive questions, set options and correctAnswer to null
and use explanation as the reference answer.

For objective questions, correctAnswer must exactly match one option.
Use unique sequential question IDs.

Do not include markdown, code fences or text outside the JSON.
"""