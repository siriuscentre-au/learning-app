export default function YearScreen({ year, completedTopics, onBack, onTopicSelect }) {
  const availableTopics = year.topics.filter((t) => t.available)
  const completedCount = availableTopics.filter(
    (t) => completedTopics[`${year.id}-${t.id}`]
  ).length

  return (
    <div className="year-screen">
      <div className="year-screen-main">
        <button className="back-btn" onClick={onBack}>
          ← Back to Years
        </button>

        <h2 className="year-title">{year.label}</h2>
        <p className="year-subtitle">Choose a topic to start your quest!</p>

        <div className="topics-grid">
          {year.topics.map((topic) => {
            const isCompleted = !!completedTopics[`${year.id}-${topic.id}`]
            return (
              <div
                key={topic.id}
                className={`topic-card ${!topic.available ? 'topic-unavailable' : ''} ${isCompleted ? 'topic-completed' : ''}`}
                onClick={() => topic.available && onTopicSelect(topic)}
              >
                <div className="topic-icon" style={{ backgroundColor: topic.iconBg }}>
                  {topic.icon}
                </div>
                <div className="topic-info">
                  <h3 className="topic-label">
                    {topic.label}
                    {isCompleted && <span className="completed-badge">✓</span>}
                  </h3>
                  <p className="topic-desc">{topic.description}</p>
                  {!topic.available && <div className="coming-soon">Coming Soon</div>}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="syllabus-sidebar">
        <div className="syllabus-header">
          <span>🎓</span>
          <span>
            {year.label} Syllabus Progress
          </span>
          <span className="syllabus-count">
            {completedCount}/{availableTopics.length}
          </span>
        </div>
        <div className="syllabus-list">
          {year.syllabus.map((item, i) => (
            <div key={i} className="syllabus-item">
              <div className={`syllabus-dot ${i < completedCount ? 'syllabus-dot-done' : ''}`} />
              <span className="syllabus-item-title">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
