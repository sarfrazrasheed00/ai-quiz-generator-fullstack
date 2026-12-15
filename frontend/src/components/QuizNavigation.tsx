type QuizNavigationProps = {
  onNext: () => void
  onPrevious: () => void
  onSubmit: () => void
  currentQuestionIndex: number
  totalQuestions: number
}

function QuizNavigation({
  onNext,
  onPrevious,
  onSubmit,
  currentQuestionIndex,
  totalQuestions
}: QuizNavigationProps) {

  const isFirstQuestion = currentQuestionIndex === 0
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1

  return (
    <div className="quiz-navigation">

      <button
        type="button"
        className="previous-btn"
        onClick={onPrevious}
        disabled={isFirstQuestion}
      >
        Previous
      </button>

      <div className="navigation-actions">

        {!isLastQuestion && (
          <button
            type="button"
            className="next-btn"
            onClick={onNext}
          >
            Next
          </button>
        )}

        {isLastQuestion && (
          <button
            type="button"
            className="submit-btn"
            onClick={onSubmit}
          >
            Submit Quiz
          </button>
        )}

      </div>

    </div>
  )
}

export default QuizNavigation