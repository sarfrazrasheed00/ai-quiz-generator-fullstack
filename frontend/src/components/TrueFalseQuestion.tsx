function TrueFalseQuestion() {
  return (
    <section className="quiz-question">

      <div className="question-header">
        <span>Question 2 of 5</span>
        <span className="question-type">True / False</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: '40%' }}
        ></div>
      </div>

      <h2>Python is a dynamically typed programming language.</h2>

      <div className="question-options">

        <label className="question-option">
          <input type="radio" name="trueFalseAnswer" value="true" />
          True
        </label>

        <label className="question-option">
          <input type="radio" name="trueFalseAnswer" value="false" />
          False
        </label>

      </div>

    </section>
  )
}

export default TrueFalseQuestion