import { useState } from 'react'
import HomeScreen from './components/HomeScreen'
import YearScreen from './components/YearScreen'
import QuizScreen from './components/QuizScreen'
import ResultScreen from './components/ResultScreen'

function App() {
  const [screen, setScreen] = useState('home')
  const [selectedYear, setSelectedYear] = useState(null)
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [quizResult, setQuizResult] = useState(null)

  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('mathquest-stats')
    return saved ? JSON.parse(saved) : { totalScore: 0, bestStreak: 0, completed: 0 }
  })

  const [completedTopics, setCompletedTopics] = useState(() => {
    const saved = localStorage.getItem('mathquest-completed')
    return saved ? JSON.parse(saved) : {}
  })

  function handleYearSelect(year) {
    setSelectedYear(year)
    setScreen('year')
  }

  function handleTopicSelect(topic) {
    setSelectedTopic(topic)
    setScreen('quiz')
  }

  function handleQuizComplete(result) {
    setQuizResult(result)

    const newStats = {
      totalScore: stats.totalScore + result.score,
      bestStreak: Math.max(stats.bestStreak, result.streak),
      completed: stats.completed + 1,
    }
    setStats(newStats)
    localStorage.setItem('mathquest-stats', JSON.stringify(newStats))

    const key = `${selectedYear.id}-${selectedTopic.id}`
    const newCompleted = { ...completedTopics, [key]: true }
    setCompletedTopics(newCompleted)
    localStorage.setItem('mathquest-completed', JSON.stringify(newCompleted))

    setScreen('result')
  }

  function handleBackToYears() {
    setScreen('home')
    setSelectedYear(null)
    setSelectedTopic(null)
  }

  function handleBackToYear() {
    setScreen('year')
    setSelectedTopic(null)
    setQuizResult(null)
  }

  function handleRetry() {
    setScreen('quiz')
    setQuizResult(null)
  }

  return (
    <div className="app">
      {screen === 'home' && (
        <HomeScreen
          stats={stats}
          completedTopics={completedTopics}
          onYearSelect={handleYearSelect}
        />
      )}
      {screen === 'year' && (
        <YearScreen
          year={selectedYear}
          completedTopics={completedTopics}
          onBack={handleBackToYears}
          onTopicSelect={handleTopicSelect}
        />
      )}
      {screen === 'quiz' && (
        <QuizScreen
          year={selectedYear}
          topic={selectedTopic}
          onBack={handleBackToYear}
          onComplete={handleQuizComplete}
        />
      )}
      {screen === 'result' && (
        <ResultScreen
          result={quizResult}
          topic={selectedTopic}
          year={selectedYear}
          onBackToYear={handleBackToYear}
          onRetry={handleRetry}
          onHome={handleBackToYears}
        />
      )}
    </div>
  )
}

export default App
