import type { QuestionProps } from '../types/quiz'

function MCQQuestion({ question, currentQuestionIndex, totalQuestions, selectedAnswer,
  onAnswerChange}: QuestionProps) {
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100
  return (
    <section className="quiz-question">

      <div className="question-header">
        Question {currentQuestionIndex + 1} of {totalQuestions}
        <span className="question-type">MCQ</span>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <h2>{question.question}</h2>

      <div className="question-options">

        {question.options?.map((option, index) => (
          <label key={index} className="question-option">
            <input
              type="radio"
              name={`answer-${question.id}`}
              value={option}
              checked={selectedAnswer === option}
              onChange={() => onAnswerChange(question.id, option)}
            />
            {String.fromCharCode(65 + index)}. {option}
          </label>
        ))}

      </div>

    </section>
  )
}

export default MCQQuestion