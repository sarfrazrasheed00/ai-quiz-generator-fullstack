import { useState } from 'react'
import Header from './components/Header'
import QuizSettings from './components/QuizSettings'
import MCQQuestion from './components/MCQQuestion'
import TrueFalseQuestion from './components/TrueFalseQuestion'
import DescriptiveQuestion from './components/DescriptiveQuestion'
import QuizNavigation from './components/QuizNavigation'
import QuizResults from './components/QuizResults'
import AnswerReview from './components/AnswerReview'
import './App.css'

type Screen = 'settings' | 'quiz' | 'results'

function App() {
  const [screen, setScreen] = useState<Screen>('settings')

  function handleGenerateQuiz() {
    setScreen('quiz')
  }

  function handleSubmitQuiz() {
    setScreen('results')
  }

  function handleRestartQuiz() {
    setScreen('settings')
  }

  return (
    <div className="app">
      <Header />

      {screen === 'settings' && (
        <QuizSettings onGenerate={handleGenerateQuiz} />
      )}

      {screen === 'quiz' && (
        <>
          <MCQQuestion />
          <TrueFalseQuestion />
          <DescriptiveQuestion />
          <QuizNavigation onSubmit={handleSubmitQuiz} />
        </>
      )}

      {screen === 'results' && (
        <>
          <QuizResults onRestart={handleRestartQuiz} />
          <AnswerReview />
        </>
      )}
    </div>
  )
}

export default App