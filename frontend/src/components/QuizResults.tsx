type QuizResultsProps = {
  onRestart: () => void
}

function QuizResults({ onRestart }: QuizResultsProps) {
  return (
    <section className="quiz-results">

      <div className="results-header">
        <h2>Quiz Completed!</h2>
        <p>Here is how you performed in your quiz.</p>
      </div>

      <div className="score-circle">
        <h2>80%</h2>
        <span>Your Score</span>
      </div>

      <div className="results-stats">

        <div className="stat-card">
          <h3>5</h3>
          <p>Total Questions</p>
        </div>

        <div className="stat-card correct-stat">
          <h3>4</h3>
          <p>Correct Answers</p>
        </div>

        <div className="stat-card incorrect-stat">
          <h3>1</h3>
          <p>Incorrect Answers</p>
        </div>

      </div>

      <div className="results-feedback">
        <h3>Performance Feedback</h3>
        <p>
          Great job! You have a good understanding of the topic.
          Keep practicing to improve your knowledge.
        </p>
      </div>

      <button
        type="button"
        className="generate-btn"
        onClick={onRestart}
      >
        Generate Another Quiz
      </button>

    </section>
  )
}

export default QuizResults