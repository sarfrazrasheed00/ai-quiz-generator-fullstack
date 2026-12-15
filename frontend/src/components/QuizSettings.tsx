type QuizSettingsProps = {
  onGenerate: () => void
}

function QuizSettings({ onGenerate }: QuizSettingsProps) {
  return (
    <section className="quiz-settings">
      <h2>Quiz Settings</h2>
      <p>Customize your quiz according to your learning goals.</p>

      <form className="quiz-form">

        <div className="form-group">
          <label htmlFor="topic">Topic / Course Name</label>
          <input
            id="topic"
            type="text"
            placeholder="e.g. Python, Machine Learning, History"
          />
        </div>

        <div className="form-row">

          <div className="form-group">
            <label htmlFor="difficulty">Difficulty Level</label>
            <select id="difficulty">
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="questionType">Question Type</label>
            <select id="questionType">
              <option value="mcq">Multiple Choice (MCQs)</option>
              <option value="true_false">True / False</option>
              <option value="descriptive">Descriptive</option>
              <option value="mixed">Mixed</option>
            </select>
          </div>

        </div>

        <div className="form-group">
          <label htmlFor="totalQuestions">Total Questions</label>
          <select id="totalQuestions">
            <option value="5">5 Questions</option>
            <option value="10">10 Questions</option>
            <option value="15">15 Questions</option>
            <option value="20">20 Questions</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="instructions">
            Additional Instructions (Optional)
          </label>
          <textarea
            id="instructions"
            rows={4}
            placeholder="Any specific requirements for your quiz..."
          />
        </div>

        <button
          type="button"
          className="generate-btn"
          onClick={onGenerate}
        >
          Generate Quiz
        </button>

      </form>
    </section>
  )
}

export default QuizSettings