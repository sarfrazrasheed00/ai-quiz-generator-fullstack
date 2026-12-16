import type { QuizConfig } from '../types/quiz'

type QuizSettingsProps = {
  onGenerate: () => void
  quizConfig: QuizConfig
  setQuizConfig: React.Dispatch<
    React.SetStateAction<QuizSettingsProps['quizConfig']>
  >
  isLoading: boolean
  error: string
}

function QuizSettings({
  onGenerate,
  quizConfig,
  setQuizConfig,
  isLoading,
  error
}: QuizSettingsProps) {

  function handleChange(
  e: React.ChangeEvent<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >
) {
  const { name, value } = e.target

  const numericFields = [
    'totalQuestions',
    'mcqMarks',
    'trueFalseMarks',
    'descriptiveMarks'
  ]

  setQuizConfig((prev) => ({
    ...prev,
    [name]: numericFields.includes(name)
      ? Number(value)
      : value
  }))
}

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (isLoading) return

    if (!quizConfig.topic.trim()) {
      alert('Please enter a topic or course name.')
      return
    }

    onGenerate()
  }
  return (
    <section className="quiz-settings">
      <h2>Quiz Settings</h2>
      <p>Customize your quiz according to your learning goals.</p>

      <form className="quiz-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="topic">Topic / Course Name</label>
          <input
            id="topic"
            name="topic"
            type="text"
            placeholder="e.g. Python, Machine Learning, History"
            value={quizConfig.topic}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">

          <div className="form-group">
            <label htmlFor="difficulty">Difficulty Level</label>
            <select
                id="difficulty"
                name="difficulty"
                value={quizConfig.difficulty}
                onChange={handleChange}
              >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="questionType">Question Type</label>
            <select
                id="questionType"
                name="questionType"
                value={quizConfig.questionType}
                onChange={handleChange}
              >
              <option value="mcq">Multiple Choice (MCQs)</option>
              <option value="true_false">True / False</option>
              <option value="descriptive">Descriptive</option>
              <option value="mixed">Mixed</option>
            </select>
          </div>

        </div>

        <div className="form-group">
          <label htmlFor="totalQuestions">Total Questions</label>
          <select
              id="totalQuestions"
              name="totalQuestions"
              value={quizConfig.totalQuestions}
              onChange={handleChange}
            >
            <option value="5">5 Questions</option>
            <option value="10">10 Questions</option>
            <option value="15">15 Questions</option>
            <option value="20">20 Questions</option>
          </select>
        </div>

        <div className="marks-configuration">

  <h3>Marks Configuration</h3>
  <p>Set the marks for each question type.</p>

  <div className="marks-fields">

    {(quizConfig.questionType === 'mcq' ||
      quizConfig.questionType === 'mixed') && (
      <div className="form-group">
        <label htmlFor="mcqMarks">MCQ Marks</label>

        <input
          id="mcqMarks"
          name="mcqMarks"
          type="number"
          min={1}
          max={100}
          value={quizConfig.mcqMarks}
          onChange={handleChange}
          required
        />
      </div>
    )}

    {(quizConfig.questionType === 'true_false' ||
      quizConfig.questionType === 'mixed') && (
      <div className="form-group">
        <label htmlFor="trueFalseMarks">True / False Marks</label>

        <input
          id="trueFalseMarks"
          name="trueFalseMarks"
          type="number"
          min={1}
          max={100}
          value={quizConfig.trueFalseMarks}
          onChange={handleChange}
          required
        />
      </div>
    )}

    {(quizConfig.questionType === 'descriptive' ||
      quizConfig.questionType === 'mixed') && (
      <div className="form-group">
        <label htmlFor="descriptiveMarks">Descriptive Marks</label>

        <input
          id="descriptiveMarks"
          name="descriptiveMarks"
          type="number"
          min={1}
          max={100}
          value={quizConfig.descriptiveMarks}
          onChange={handleChange}
          required
        />
      </div>
    )}

  </div>

</div>

        <div className="form-group">
          <label htmlFor="instructions">
            Additional Instructions (Optional)
          </label>
          <textarea
            id="instructions"
            name="instructions"
            rows={4}
            placeholder="Any specific requirements for your quiz..."
            value={quizConfig.instructions}
            onChange={handleChange}
          />
        </div>

        {error && (
          <div className="error-message" role="alert">
            <strong>Unable to generate quiz</strong>
            <p>{error}</p>
          </div>
        )}

        <button
          type="submit"
          className="generate-btn"
          disabled={isLoading}
        >
          {isLoading && <span className="loading-spinner"></span>}

          {isLoading ? 'Generating Quiz...' : 'Generate Quiz'}
        </button>

      </form>
    </section>
  )
}

export default QuizSettings