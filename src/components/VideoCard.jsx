import { useState, useRef, useEffect } from 'react'
import './VideoCard.css'

function VideoCard({ video, onPlay }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const cardRef = useRef(null)

  // Close dropdown when mouse leaves the card
  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handleMouseLeave = () => {
      setDropdownOpen(false)
    }

    card.addEventListener('mouseleave', handleMouseLeave)
    return () => card.removeEventListener('mouseleave', handleMouseLeave)
  }, [])

  const toggleDropdown = (e) => {
    e.stopPropagation()
    setDropdownOpen((prev) => !prev)
  }

  const handleOptionClick = (e) => {
    e.stopPropagation()
    // No-op: placeholder functionality
  }

  const handleCardClick = () => {
    if (!dropdownOpen) {
      onPlay()
    }
  }

  return (
    <div className="video-card" ref={cardRef} id={`video-card-${video.id}`} onClick={handleCardClick}>
      <img
        className="video-card__thumbnail"
        src={video.thumbnail}
        alt={video.title}
        loading="lazy"
      />
      <span className="video-card__duration">{video.duration}</span>

      <div className="video-card__overlay">
        <h3 className="video-card__title">{video.title}</h3>
        <p className="video-card__desc">{video.description}</p>

        <div className="video-card__ai-btn-wrapper">
          <button
            className={`video-card__ai-btn ${dropdownOpen ? 'open' : ''}`}
            onClick={toggleDropdown}
            id={`ai-btn-${video.id}`}
          >
            <span className="ai-icon">🤖</span>
            AI Summary
            <span className="chevron">▼</span>
          </button>

          <div className={`video-card__dropdown ${dropdownOpen ? 'open' : ''}`}>
            <div className="video-card__dropdown-header">Summary Length</div>
            <button className="video-card__dropdown-item" onClick={handleOptionClick}>
              <span className="item-icon">⚡</span>
              <span className="item-label">Short</span>
              <span className="item-duration">~1 min</span>
            </button>
            <button className="video-card__dropdown-item" onClick={handleOptionClick}>
              <span className="item-icon">📄</span>
              <span className="item-label">Medium</span>
              <span className="item-duration">~3 min</span>
            </button>
            <button className="video-card__dropdown-item" onClick={handleOptionClick}>
              <span className="item-icon">📚</span>
              <span className="item-label">Long</span>
              <span className="item-duration">~5 min</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoCard
