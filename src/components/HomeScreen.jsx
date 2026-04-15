import { years } from '../data/data'

export default function HomeScreen({ stats, completedTopics, onYearSelect }) {
  return (
    <div className="home-screen">
      <div className="home-header">
        <h1 className="app-title">🎓 Math Quest</h1>
        <p className="app-subtitle">Level up your math skills with interactive challenges!</p>

        <div className="stats-bar">
          <div className="stat-card">
            <span className="stat-icon">🏆</span>
            <span className="stat-label">Total Score</span>
            <span className="stat-value">{stats.totalScore}</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">⚡</span>
            <span className="stat-label">Best Streak</span>
            <span className="stat-value">{stats.bestStreak}</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🎯</span>
            <span className="stat-label">Completed</span>
            <span className="stat-value">{stats.completed}</span>
          </div>
        </div>
      </div>

      <div className="years-grid">
        {years.map((year) => {
          const availableTopics = year.topics.filter((t) => t.available)
          const completedCount = availableTopics.filter(
            (t) => completedTopics[`${year.id}-${t.id}`]
          ).length

          return (
            <div
              key={year.id}
              className="year-card"
              style={{ borderColor: year.borderColor }}
              onClick={() => onYearSelect(year)}
            >
              <span className="year-card-label" style={{ color: year.borderColor }}>
                {year.label}
              </span>
              <p className="year-card-desc">{year.description}</p>
              {completedCount > 0 && (
                <span className="year-progress-badge">
                  {completedCount}/{availableTopics.length} done
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
