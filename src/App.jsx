import { useState } from 'react'
import Header from './components/Header'
import VideoGrid from './components/VideoGrid'
import VideoPlayer from './components/VideoPlayer'

const mockVideos = [
  {
    id: 1,
    title: "Avengers Endgame Final Battle Scene 4K 60fps 'Avengers Assemble'",
    description: 'The epic final battle of Avengers Endgame in stunning 4K 60fps — the moment every Marvel fan waited for.',
    thumbnail: 'https://img.youtube.com/vi/8gcRTMr-rlg/hqdefault.jpg',
    duration: '12:47',
    youtubeId: '8gcRTMr-rlg',
  },
  {
    id: 2,
    title: 'Epic Kung Fu Panda Final Fight Scenes',
    description: 'The most epic fight scenes from the Kung Fu Panda franchise — Po at his absolute best.',
    thumbnail: 'https://img.youtube.com/vi/20U4saRdRUI/hqdefault.jpg',
    duration: '28:15',
    youtubeId: '20U4saRdRUI',
  },
  {
    id: 3,
    title: 'The Minions Search for a Master to Serve | Minions',
    description: 'The hilarious Minions journey through history searching for the most despicable master to serve.',
    thumbnail: 'https://img.youtube.com/vi/77yJmforS_0/hqdefault.jpg',
    duration: '10:22',
    youtubeId: '77yJmforS_0',
  },
  {
    id: 4,
    title: 'Oblivion | The Drone Chase in 4K HDR',
    description: 'A thrilling drone chase sequence from Oblivion in breathtaking 4K HDR — pure sci-fi action.',
    thumbnail: 'https://img.youtube.com/vi/zRvXcyznOsQ/hqdefault.jpg',
    duration: '11:35',
    youtubeId: 'zRvXcyznOsQ',
  },
  {
    id: 5,
    title: "Snow White & The Huntsman | Chris Hemsworth's Deadly Quest | Extended Preview",
    description: "Chris Hemsworth's extended preview from Snow White & The Huntsman — action-packed dark fantasy.",
    thumbnail: 'https://img.youtube.com/vi/zF7AQPr2ins/hqdefault.jpg',
    duration: '10:00',
    youtubeId: 'zF7AQPr2ins',
  },
  {
    id: 6,
    title: 'Final Battle Scene | Jurassic World',
    description: 'The incredible final battle from Jurassic World — dinosaurs clash in an unforgettable showdown.',
    thumbnail: 'https://img.youtube.com/vi/FtCslvCjZEY/hqdefault.jpg',
    duration: '10:42',
    youtubeId: 'FtCslvCjZEY',
  },
  {
    id: 7,
    title: 'The Wild Robot (2024) - Learning To Fly Scene | Movieclips',
    description: "A touching scene from The Wild Robot where Roz teaches Brightbill to fly — heartwarming animation.",
    thumbnail: 'https://img.youtube.com/vi/UIchWB4ic04/hqdefault.jpg',
    duration: '10:15',
    youtubeId: 'UIchWB4ic04',
  },
  {
    id: 8,
    title: "A.I. — Humanity's Final Invention?",
    description: "Kurzgesagt explores whether artificial intelligence could be humanity's last and greatest invention.",
    thumbnail: 'https://img.youtube.com/vi/fa8k8IQ1_X0/hqdefault.jpg',
    duration: '12:33',
    youtubeId: 'fa8k8IQ1_X0',
  },
  {
    id: 9,
    title: "'The wand chooses the wizard, Mr Potter' | Harry Potter and the Philosopher's Stone",
    description: "The iconic scene where Harry visits Ollivanders and his wand chooses him — pure magic.",
    thumbnail: 'https://img.youtube.com/vi/XKpsvkzyIgo/hqdefault.jpg',
    duration: '10:05',
    youtubeId: 'XKpsvkzyIgo',
  },
  {
    id: 10,
    title: 'VARANASI to the WORLD - Mahesh Babu | Priyanka Chopra | SS Rajamouli',
    description: 'A spectacular cinematic journey from Varanasi to the world — featuring Mahesh Babu and directed by SS Rajamouli.',
    thumbnail: 'https://img.youtube.com/vi/DMD2uthghWE/hqdefault.jpg',
    duration: '10:30',
    youtubeId: 'DMD2uthghWE',
  },
  {
    id: 11,
    title: 'Interstellar Docking Scene',
    description: 'The intense, edge-of-your-seat docking scene from Christopher Nolan\'s Interstellar masterpiece.',
    thumbnail: 'https://img.youtube.com/vi/v2H1s9gj5DA/hqdefault.jpg',
    duration: '07:07',
    youtubeId: 'v2H1s9gj5DA',
  },
  {
    id: 12,
    title: 'The Penguins Best Moments from Madagascar 2 🌀 4K',
    description: 'The funniest and best moments of the Penguins from Madagascar 2 in glorious 4K quality.',
    thumbnail: 'https://img.youtube.com/vi/13xYy-1hH80/hqdefault.jpg',
    duration: '15:20',
    youtubeId: '13xYy-1hH80',
  },
]

function App() {
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <div className="app">
      <Header />
      <VideoGrid videos={mockVideos} onPlayVideo={setActiveVideo} />
      {activeVideo && (
        <VideoPlayer video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </div>
  )
}

export default App
