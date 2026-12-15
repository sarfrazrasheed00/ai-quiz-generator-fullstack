import './App.css'
import AnswerReview from './components/AnswerReview'
import DescriptiveQuestion from './components/DescriptiveQuestion'
import Header from './components/Header'
import MCQQuestion from './components/MCQQuestion'
import QuizNavigation from './components/QuizNavigation'
import QuizResults from './components/QuizResults'
import QuizSettings from './components/QuizSettings'
import TrueFalseQuestion from './components/TrueFalseQuestion'

function App() {
  return (
    <div className="app">
      <Header />
      <QuizSettings />
      <MCQQuestion />
      <TrueFalseQuestion />
      <DescriptiveQuestion />
      <QuizNavigation />
      <QuizResults />
      <AnswerReview />
    </div>
  )
}

export default App