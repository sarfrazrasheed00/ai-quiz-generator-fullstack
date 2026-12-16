# AI Quiz Generator — Full Stack

An AI-powered quiz generation and assessment application
built using React, TypeScript, FastAPI, and Groq LLM.

## Overview

The application generates customized quizzes on any topic,
automatically evaluates objective and descriptive answers,
and provides detailed performance feedback.

## Features

- AI-powered quiz generation
- Custom topic and difficulty selection
- Configurable number of questions
- Multiple Choice Questions (MCQs)
- True/False Questions
- Descriptive Questions
- Mixed Question Types
- Custom marks configuration for each question type
- Additional instructions for quiz generation
- Dynamic question navigation
- Quiz progress tracking
- Automatic objective answer scoring
- AI-powered descriptive answer evaluation
- Partial marks for descriptive answers
- Personalized feedback and improvement suggestions
- Combined objective and descriptive scoring
- Detailed answer review
- Individual question marks
- Dynamic quiz topic display
- Loading indicators and error handling

## Technology Stack

### Frontend

- React.js
- TypeScript
- Vite
- CSS

### Backend

- Python
- FastAPI
- Pydantic
- Uvicorn

### Artificial Intelligence

- Groq API
- OpenAI GPT-OSS 20B
- Prompt Engineering
- Structured JSON Generation
- AI Answer Evaluation

## Application Workflow

1. Configure the quiz topic, difficulty, and question types.
2. Assign custom marks for each question type.
3. Generate questions using Groq LLM.
4. Validate generated questions using Pydantic.
5. Attempt and submit the quiz.
6. Automatically evaluate objective answers.
7. Evaluate descriptive answers using AI.
8. Calculate combined marks and percentage.
9. Display results, feedback, and detailed answer review.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | /api/generate-quiz | Generate customized quizzes |
| POST | /api/evaluate-answer | Evaluate descriptive answers |

## Installation and Setup

### Clone Repository

```bash
git clone https://github.com/sarfrazrasheed00/ai-quiz-generator-fullstack.git
cd ai-quiz-generator-fullstack
```

### Backend Setup (Windows)

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Create a `.env` file inside the backend directory:

```env
APP_NAME=AI Quiz Generator
GROQ_API_KEY=your_groq_api_key
LLM_MODEL=openai/gpt-oss-20b
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

Backend: http://localhost:8000

API Documentation: http://localhost:8000/docs

### Frontend Setup

Open a separate terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## Project Status

Core functionality completed.

## Author

Sarfraz Rasheed

GitHub: https://github.com/sarfrazrasheed00