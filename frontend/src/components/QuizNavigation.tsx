type QuizNavigationProps = {
  onSubmit: () => void
}

function QuizNavigation({ onSubmit }: QuizNavigationProps) {
  return (
    <div className="quiz-navigation">

      <button type="button" className="previous-btn">
        Previous
      </button>

      <div className="navigation-actions">
        <button type="button" className="next-btn">
          Next
        </button>

        <button
          type="button"
          className="submit-btn"
          onClick={onSubmit}
        >
          Submit Quiz
        </button>
      </div>

    </div>
  )
}

export default QuizNavigation