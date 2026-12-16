type QuizNavigationProps = {
  onNext: () => void
  onPrevious: () => void
  onSubmit: () => void
  currentQuestionIndex: number
  totalQuestions: number
  isEvaluating: boolean
}

function QuizNavigation({
  onNext,
  onPrevious,
  onSubmit,
  currentQuestionIndex,
  totalQuestions,
  isEvaluating
}: QuizNavigationProps) {

  const isFirstQuestion = currentQuestionIndex === 0
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1

  return (
    <div className="quiz-navigation">

      <button
        type="button"
        className="previous-btn"
        onClick={onPrevious}
        disabled={isFirstQuestion || isEvaluating}
      >
        Previous
      </button>

      <div className="navigation-actions">

        {!isLastQuestion && (
          <button
            type="button"
            className="next-btn"
            onClick={onNext}
            disabled={isEvaluating}
          >
            Next
          </button>
        )}

        {isLastQuestion && (
          <button
            type="button"
            className="submit-btn"
            onClick={onSubmit}
            disabled={isEvaluating}
          >
            {isEvaluating && (
              <span className="loading-spinner"></span>
            )}

            {isEvaluating ? 'Evaluating Answers...' : 'Submit Quiz'}
          </button>
        )}

      </div>

    </div>
  )
}

export default QuizNavigation