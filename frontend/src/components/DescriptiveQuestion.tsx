function DescriptiveQuestion() {
  return (
    <section className="quiz-question">

      <div className="question-header">
        <span>Question 3 of 5</span>
        <span className="question-type">Descriptive</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: '60%' }}
        ></div>
      </div>

      <h2>
        Explain the difference between a list and a tuple in Python.
      </h2>

      <div className="form-group">
        <label htmlFor="descriptiveAnswer">Your Answer</label>

        <textarea
          id="descriptiveAnswer"
          rows={6}
          placeholder="Write your answer here..."
        />
      </div>

      <p className="answer-hint">
        Your answer will be evaluated by AI after submission.
      </p>

    </section>
  )
}

export default DescriptiveQuestion