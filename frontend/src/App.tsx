import './App.css'
import DescriptiveQuestion from './components/DescriptiveQuestion'
import Header from './components/Header'
import MCQQuestion from './components/MCQQuestion'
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
    </div>
  )
}

export default App