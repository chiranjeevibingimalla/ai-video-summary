import { useState, useEffect } from 'react'
import './VideoPlayer.css'

function VideoPlayer({ video, onClose }) {
  const [summaryOpen, setSummaryOpen] = useState(false)

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  const handleSummaryOption = (e) => {
    e.stopPropagation()
    // No-op: placeholder functionality
  }

  return (
    <div
      className={`video-player-overlay ${video ? 'open' : ''}`}
      onClick={handleOverlayClick}
      id="video-player-overlay"
    >
      {video && (
        <div className="video-player">
          <button
            className="video-player__close"
            onClick={onClose}
            id="video-player-close"
            aria-label="Close video player"
          >
            ✕
          </button>
          <iframe
            className="video-player__video"
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            frameBorder="0"
            id="video-player-video"
          />
          <div className="video-player__info">
            <div className="video-player__info-row">
              <div className="video-player__text">
                <h2 className="video-player__title">{video.title}</h2>
                <p className="video-player__desc">{video.description}</p>
              </div>
              <div className="video-player__ai-wrapper">
                <button
                  className={`video-player__ai-btn ${summaryOpen ? 'open' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSummaryOpen((prev) => !prev)
                  }}
                  id="video-player-ai-btn"
                >
                  <span className="ai-icon">🤖</span>
                  AI Summary
                  <span className="chevron">▼</span>
                </button>
                <div className={`video-player__dropdown ${summaryOpen ? 'open' : ''}`}>
                  <div className="video-player__dropdown-header">Summary Length</div>
                  <button className="video-player__dropdown-item" onClick={handleSummaryOption}>
                    <span className="item-icon">⚡</span>
                    <span className="item-label">Short</span>
                    <span className="item-duration">~1 min</span>
                  </button>
                  <button className="video-player__dropdown-item" onClick={handleSummaryOption}>
                    <span className="item-icon">📄</span>
                    <span className="item-label">Medium</span>
                    <span className="item-duration">~3 min</span>
                  </button>
                  <button className="video-player__dropdown-item" onClick={handleSummaryOption}>
                    <span className="item-icon">📚</span>
                    <span className="item-label">Long</span>
                    <span className="item-duration">~5 min</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VideoPlayer
