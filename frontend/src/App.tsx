import './App.css'
import Header from './components/Header'
import MCQQuestion from './components/MCQQuestion'
import QuizSettings from './components/QuizSettings'

function App() {
  return (
    <div className="app">
      <Header />
      <QuizSettings />
      <MCQQuestion />
    </div>
  )
}

export default App