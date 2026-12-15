function MCQQuestion() {
  return (
    <section className="quiz-question">

      <div className="question-header">
        <span>Question 1 of 5</span>
        <span className="question-type">MCQ</span>
      </div>

      <div className="progress-track">
        <div className="progress-fill"></div>
      </div>

      <h2>Which keyword is used to define a function in Python?</h2>

      <div className="question-options">

        <label className="question-option">
          <input type="radio" name="answer" value="function" />
          A. function
        </label>

        <label className="question-option">
          <input type="radio" name="answer" value="def" />
          B. def
        </label>

        <label className="question-option">
          <input type="radio" name="answer" value="func" />
          C. func
        </label>

        <label className="question-option">
          <input type="radio" name="answer" value="define" />
          D. define
        </label>

      </div>

    </section>
  )
}

export default MCQQuestion