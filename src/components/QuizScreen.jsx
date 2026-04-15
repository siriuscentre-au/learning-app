import { useState } from 'react'

export default function QuizScreen({ year, topic, onBack, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isRevealed, setIsRevealed] = useState(false)
  const [score, setScore] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [currentStreak, setCurrentStreak] = useState(0)
  const [answers, setAnswers] = useState([])

  const questions = topic.questions
  const currentQ = questions[currentIndex]
  const progress = (currentIndex / questions.length) * 100

  function handleSelect(option) {
    if (isRevealed) return
    setSelectedAnswer(option)
    setIsRevealed(true)

    const correct = option === currentQ.answer
    const newStreak = correct ? currentStreak + 1 : 0
    const newScore = correct ? score + 1 : score

    setScore(newScore)
    setCurrentStreak(newStreak)
    setBestStreak((prev) => Math.max(prev, newStreak))
    setAnswers((prev) => [...prev, { question: currentQ, selected: option, correct }])
  }

  function handleNext() {
    if (currentIndex + 1 >= questions.length) {
      onComplete({
        score,
        total: questions.length,
        streak: bestStreak,
        answers,
      })
    } else {
      setCurrentIndex((i) => i + 1)
      setSelectedAnswer(null)
      setIsRevealed(false)
    }
  }

  function getOptionClass(option) {
    if (!isRevealed) return selectedAnswer === option ? 'option selected' : 'option'
    if (option === currentQ.answer) return 'option correct'
    if (option === selectedAnswer) return 'option incorrect'
    return 'option'
  }

  return (
    <div className="quiz-screen">
      <div className="quiz-header">
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
        <div className="quiz-meta">
          <span className="quiz-topic-label">{topic.label}</span>
          <span className="quiz-score">
            Score: {score}/{isRevealed ? currentIndex + 1 : currentIndex}
          </span>
        </div>
      </div>

      <div className="quiz-progress-bar">
        <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="quiz-content">
        <div className="question-counter">
          Question {currentIndex + 1} of {questions.length}
          {topic.isOlympiad && (
            <span className="olympiad-badge">🏆 APSMO Olympiad</span>
          )}
        </div>

        <div className="question-text">
          {currentQ.question.split('\n').map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        <div className="options-grid">
          {currentQ.options.map((option) => (
            <button
              key={option}
              className={getOptionClass(option)}
              onClick={() => handleSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>

        {isRevealed && (
          <div
            className={`explanation ${
              selectedAnswer === currentQ.answer ? 'explanation-correct' : 'explanation-incorrect'
            }`}
          >
            <strong>{selectedAnswer === currentQ.answer ? '✅ Correct!' : '❌ Not quite'}</strong>
            <p>{currentQ.explanation}</p>
          </div>
        )}

        {isRevealed && (
          <button className="next-btn" onClick={handleNext}>
            {currentIndex + 1 >= questions.length ? 'See Results →' : 'Next Question →'}
          </button>
        )}
      </div>
    </div>
  )
}
