import type { Question, EvaluationResponse } from '../types/quiz'

type AnswerReviewProps = {
  questions: Question[]
  answers: Record<number, string>
  evaluations: Record<number, EvaluationResponse>
}

function AnswerReview({ questions, answers, evaluations }: AnswerReviewProps) {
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

        const evaluation = evaluations[question.id]

        const earnedMarks = !isAnswered
          ? 0
          : isDescriptive
            ? evaluation?.earnedMarks ?? 0
            : isCorrect
              ? question.marks
              : 0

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

              <div className="review-status-group">

                {!isAnswered ? (
                  <span className="status-unanswered">Unanswered</span>
                ) : isDescriptive ? (
                  <span className="status-marks">
                    {evaluation ? 'Evaluated' : 'Pending Evaluation'}
                  </span>
                ) : isCorrect ? (
                  <span className="status-correct">Correct</span>
                ) : (
                  <span className="status-incorrect">Incorrect</span>
                )}

                <span className="question-marks">
                  {isDescriptive && isAnswered && !evaluation
                    ? 'Pending'
                    : earnedMarks} / {question.marks} Marks
                </span>

              </div>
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

              {isDescriptive && evaluation && (
                <>
                  <h4>AI Feedback</h4>
                  <p>{evaluation.feedback}</p>

                  {evaluation.suggestions.length > 0 && (
                    <>
                      <h4>Improvement Suggestions</h4>

                      <ul className="evaluation-suggestions">
                        {evaluation.suggestions.map((suggestion, index) => (
                          <li key={index}>{suggestion}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </>
              )}
            </div>

          </div>
        )
      })}

    </section>
  )
}

export default AnswerReview