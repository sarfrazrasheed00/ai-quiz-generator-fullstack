import type { Question } from "../types/quiz"

type MCQQuestionProps = {
  question: Question
}

function MCQQuestion({ question }: MCQQuestionProps) {
  return (
    <section className="quiz-question">

      <div className="question-header">
        <span>Question 1 of 3</span>
        <span className="question-type">MCQ</span>
      </div>

      <div className="progress-track">
        <div className="progress-fill"></div>
      </div>

      <h2>{question.question}</h2>

      <div className="question-options">

        {question.options?.map((option, index) => (
          <label key={index} className="question-option">
            <input
              type="radio"
              name={`answer-${question.id}`}
              value={option}
            />
            {String.fromCharCode(65 + index)}. {option}
          </label>
        ))}

      </div>

    </section>
  )
}

export default MCQQuestion