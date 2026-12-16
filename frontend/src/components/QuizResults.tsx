import type { QuizResult } from '../types/quiz'

type QuizResultsProps = {
  result: QuizResult
  onRestart: () => void
}

function QuizResults({ result, onRestart }: QuizResultsProps) {
  return (
    <section className="quiz-results">

      <div className="results-header">
        <h2>Quiz Completed!</h2>
        <p>Here is how you performed in your quiz.</p>
      </div>

      <div className="score-circle">
        <h2>{Math.round(result.percentage)}%</h2>
        <span>Your Score</span>
      </div>

      <div className="results-stats">

        <div className="stat-card">
          <h3>{result.totalQuestions}</h3>
          <p>Total Questions</p>
        </div>

        <div className="stat-card correct-stat">
          <h3>{result.correctAnswers}</h3>
          <p>Correct Objective Answers</p>
        </div>

        <div className="stat-card incorrect-stat">
          <h3>{result.incorrectAnswers}</h3>
          <p>Incorrect Objective Answers</p>
        </div>

        <div className="stat-card">
          <h3>{result.unansweredQuestions}</h3>
          <p>Unanswered</p>
        </div>

        <div className="stat-card">
          <h3>{result.earnedMarks}</h3>
          <p>Earned Marks</p>
        </div>

        <div className="stat-card">
          <h3>{result.totalMarks}</h3>
          <p>Total Marks</p>
        </div>

        <div className="stat-card">
          <h3>
            {result.objectiveMarks} / {result.objectiveTotalMarks}
          </h3>
          <p>Objective Marks</p>
        </div>

        <div className="stat-card">
          <h3>
            {result.descriptiveMarks} / {result.descriptiveTotalMarks}
          </h3>
          <p>Descriptive Marks</p>
        </div>

      </div>

      <div className="results-feedback">
        <h3>Performance Feedback</h3>

        <p>
          {result.totalMarks === 0
            ? 'No questions were evaluated.'
            : result.percentage >= 80
              ? 'Excellent work! You have a strong understanding of the topic.'
              : result.percentage >= 50
                ? 'Good effort! Keep practicing to improve your knowledge.'
                : 'Keep learning and practicing to improve your score.'}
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