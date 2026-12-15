import type { Question } from '../types/quiz'

type TrueFalseQuestionProps = {
  question: Question
}

function TrueFalseQuestion({ question }: TrueFalseQuestionProps) {
  return (
    <section className="quiz-question">

      <div className="question-header">
        <span>Question 2 of 3</span>
        <span className="question-type">True / False</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: '40%' }}
        ></div>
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
            {option}
          </label>
        ))}

      </div>

    </section>
  )
}

export default TrueFalseQuestion