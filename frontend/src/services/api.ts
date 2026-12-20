import type {
  QuizConfig,
  QuizResponse,
  EvaluationRequest,
  EvaluationResponse
} from '../types/quiz'

const API_BASE_URL = 'https://ai-quiz-generator-backend-six.vercel.app/api'

export async function generateQuiz(
  config: QuizConfig
): Promise<QuizResponse> {

  const response = await fetch(`${API_BASE_URL}/generate-quiz`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(config)
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(
      typeof error.detail === 'string'
        ? error.detail
        : 'Failed to generate quiz'
    )
  }

  return response.json()
}

export async function evaluateAnswer(
  data: EvaluationRequest
): Promise<EvaluationResponse> {

  const response = await fetch(`${API_BASE_URL}/evaluate-answer`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })

  if (!response.ok) {
    const error = await response.json()

    throw new Error(
      typeof error.detail === 'string'
        ? error.detail
        : 'Failed to evaluate answer'
    )
  }

  return response.json()
}
