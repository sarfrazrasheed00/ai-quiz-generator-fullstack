import type { Question } from '../types/quiz'

type AnswerReviewProps = {
  questions: Question[]
  answers: Record<number, string>
}

function AnswerReview({ questions, answers }: AnswerReviewProps) {
  return (
    <section className="answer-review">

      <h2>Answer Review</h2>
      <p>Review your answers and learn from your mistakes.</p>

      {questions.map((question, index) => {

        const userAnswer = answers[question.id] ?? ''
        const isAnswered = userAnswer.trim() !== ''
        const isDescriptive = question.type === 'descriptive'
        const isCorrect = isAnswered &&
          userAnswer === question.correctAnswer

        return (
          <div className="review-card" key={question.id}>

            <div className="review-header">
              <span>
                Question {index + 1} — {
                  question.type === 'mcq'
                    ? 'MCQ'
                    : question.type === 'true_false'
                      ? 'True / False'
                      : 'Descriptive'
                }
              </span>

              {!isAnswered ? (
                <span className="status-unanswered">Unanswered</span>
              ) : isDescriptive ? (
                <span className="status-marks">Pending Evaluation</span>
              ) : isCorrect ? (
                <span className="status-correct">Correct</span>
              ) : (
                <span className="status-incorrect">Incorrect</span>
              )}
            </div>

            <h3>{question.question}</h3>

            <p>
              Your Answer: <strong>
                {isAnswered ? userAnswer : 'Not answered'}
              </strong>
            </p>

            {!isDescriptive && (
              <p>
                Correct Answer: <strong>{question.correctAnswer}</strong>
              </p>
            )}

            <div className="explanation-box">
              <h4>
                {isDescriptive ? 'Reference Answer' : 'Explanation'}
              </h4>

              <p>{question.explanation}</p>

              {isDescriptive && isAnswered && (
                <p>AI evaluation is not available yet.</p>
              )}
            </div>

          </div>
        )
      })}

    </section>
  )
}

export default AnswerReview