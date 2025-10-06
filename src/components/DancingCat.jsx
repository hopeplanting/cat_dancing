import { useState } from 'react'
import catImage from '../assets/images/cat.svg'
import '../styles/animations.css'

function DancingCat() {
  const [isPlaying, setIsPlaying] = useState(true)

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="dancing-cat-container">
      <h1 className="title">🐱 Dancing Cat 🐱</h1>

      <div className={`cat-wrapper ${isPlaying ? 'dancing' : 'paused'}`}>
        <img src={catImage} alt="Dancing Cat" className="cat" />
      </div>

      <button className="control-button" onClick={toggleAnimation}>
        {isPlaying ? '⏸️ Pause' : '▶️ Play'}
      </button>
    </div>
  )
}

export default DancingCat
