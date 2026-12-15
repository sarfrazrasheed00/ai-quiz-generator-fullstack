function AnswerReview() {
  return (
    <section className="answer-review">

      <h2>Answer Review</h2>
      <p>Review your answers and learn from your mistakes.</p>

      <div className="review-card">

        <div className="review-header">
          <span>Question 1 — MCQ</span>
          <span className="status-correct">Correct</span>
        </div>

        <h3>Which keyword is used to define a function in Python?</h3>

        <p>Your Answer: <strong>def</strong></p>
        <p>Correct Answer: <strong>def</strong></p>

        <div className="explanation-box">
          <h4>Explanation</h4>
          <p>The def keyword is used to define a function in Python.</p>
        </div>

      </div>

      <div className="review-card">

        <div className="review-header">
          <span>Question 2 — True / False</span>
          <span className="status-incorrect">Incorrect</span>
        </div>

        <h3>Python is a dynamically typed programming language.</h3>

        <p>Your Answer: <strong>False</strong></p>
        <p>Correct Answer: <strong>True</strong></p>

        <div className="explanation-box">
          <h4>Explanation</h4>
          <p>Python determines variable types at runtime.</p>
        </div>

      </div>

      <div className="review-card">

        <div className="review-header">
          <span>Question 3 — Descriptive</span>
          <span className="status-marks">4 / 5 Marks</span>
        </div>

        <h3>Explain the difference between a list and a tuple in Python.</h3>

        <p>
          Your Answer: Lists are mutable, while tuples are immutable.
        </p>

        <div className="explanation-box">
          <h4>AI Feedback</h4>
          <p>Your answer correctly explains the main difference.</p>

          <h4>Improvement Suggestions</h4>
          <p>Include examples and explain their syntax differences.</p>
        </div>

      </div>

    </section>
  )
}

export default AnswerReview