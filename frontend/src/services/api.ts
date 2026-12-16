import type { QuizConfig, QuizResponse } from '../types/quiz'

const API_BASE_URL = 'http://127.0.0.1:8000/api'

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