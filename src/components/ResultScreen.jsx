export default function ResultScreen({ result, topic, year, onBackToYear, onRetry, onHome }) {
  const percentage = Math.round((result.score / result.total) * 100)

  function getMessage() {
    if (percentage === 100) return { emoji: '🌟', text: 'Perfect Score! Outstanding!' }
    if (percentage >= 80) return { emoji: '🎉', text: 'Excellent work!' }
    if (percentage >= 60) return { emoji: '👍', text: 'Good effort! Keep practising!' }
    return { emoji: '💪', text: 'Keep going! Practice makes perfect!' }
  }

  const { emoji, text } = getMessage()

  return (
    <div className="result-screen">
      <div className="result-card">
        <div className="result-emoji">{emoji}</div>
        <h2 className="result-title">{text}</h2>
        <p className="result-topic">
          {year.label} — {topic.label}
        </p>

        <div className="result-stats">
          <div className="result-stat">
            <span className="result-stat-value">
              {result.score}/{result.total}
            </span>
            <span className="result-stat-label">Correct</span>
          </div>
          <div className="result-stat">
            <span className="result-stat-value">{percentage}%</span>
            <span className="result-stat-label">Score</span>
          </div>
          <div className="result-stat">
            <span className="result-stat-value">{result.streak}</span>
            <span className="result-stat-label">Best Streak</span>
          </div>
        </div>

        <div className="result-review">
          {result.answers.map((a, i) => (
            <div
              key={i}
              className={`review-item ${a.correct ? 'review-correct' : 'review-incorrect'}`}
            >
              <span>{a.correct ? '✅' : '❌'}</span>
              <span>
                {a.correct
                  ? `Q${i + 1}: Correct`
                  : `Q${i + 1}: You answered "${a.selected}" — answer is "${a.question.answer}"`}
              </span>
            </div>
          ))}
        </div>

        <div className="result-actions">
          <button className="btn-secondary" onClick={onRetry}>
            Try Again
          </button>
          <button className="btn-primary" onClick={onBackToYear}>
            Back to Topics
          </button>
          <button className="btn-secondary" onClick={onHome}>
            Home
          </button>
        </div>
      </div>
    </div>
  )
}
