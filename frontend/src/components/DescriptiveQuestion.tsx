import type { QuestionProps } from '../types/quiz'

function DescriptiveQuestion({ question, currentQuestionIndex, totalQuestions, selectedAnswer,
  onAnswerChange}: QuestionProps) {
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100
  return (
    <section className="quiz-question">

      <div className="question-header">
        Question {currentQuestionIndex + 1} of {totalQuestions}
        <span className="question-type">Descriptive</span>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <h2>{question.question}</h2>

      <div className="form-group">
        <label htmlFor={`answer-${question.id}`}>
          Your Answer
        </label>

        <textarea
          id={`answer-${question.id}`}
          rows={6}
          placeholder="Write your answer here..."
          value={selectedAnswer}
          onChange={(e) =>
            onAnswerChange(question.id, e.target.value)
          }
        />
      </div>

      <p className="answer-hint">
        Your answer will be evaluated by AI after submission.
      </p>

    </section>
  )
}

export default DescriptiveQuestion