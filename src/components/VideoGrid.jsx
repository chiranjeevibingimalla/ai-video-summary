import { useState } from 'react'
import VideoCard from './VideoCard'
import './VideoGrid.css'

const categories = ['All', 'Technology', 'Science', 'Education', 'Entertainment', 'Gaming', 'Music']

function VideoGrid({ videos, onPlayVideo }) {
  const [activeFilter, setActiveFilter] = useState('All')

  return (
    <section className="video-grid-section" id="video-grid-section">
      <h1 className="video-grid__heading">Explore Videos</h1>
      <p className="video-grid__subheading">
        Hover over any video for details · Click AI Summary to choose your preferred length
      </p>

      <div className="video-grid__filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`video-grid__filter-pill ${activeFilter === cat ? 'active' : ''}`}
            onClick={() => setActiveFilter(cat)}
            id={`filter-${cat.toLowerCase()}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="video-grid">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} onPlay={() => onPlayVideo(video)} />
        ))}
      </div>
    </section>
  )
}

export default VideoGrid
