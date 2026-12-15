import type { Question } from '../types/quiz'

type DescriptiveQuestionProps = {
  question: Question
}

function DescriptiveQuestion({ question }: DescriptiveQuestionProps) {
  return (
    <section className="quiz-question">

      <div className="question-header">
        <span>Question 3 of 3</span>
        <span className="question-type">Descriptive</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: '60%' }}
        ></div>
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
        />
      </div>

      <p className="answer-hint">
        Your answer will be evaluated by AI after submission.
      </p>

    </section>
  )
}

export default DescriptiveQuestion