type HeaderProps = {
  topic?: string
}

function Header({ topic }: HeaderProps) {
  return (
    <header className="app-header">
      <span className="header-badge">AI-Powered Learning</span>

      <h1>AI Quiz Generator</h1>

      <p>
        {topic
          ? `Quiz Topic: ${topic}`
          : 'Create personalized quizzes on any topic and test your knowledge with AI.'}
      </p>
    </header>
  )
}

export default Header