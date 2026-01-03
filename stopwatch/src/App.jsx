import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  // State management for stopwatch
  const [time, setTime] = useState(0) // Time in milliseconds
  const [isRunning, setIsRunning] = useState(false)
  const [laps, setLaps] = useState([])
  
  // Reference for interval
  const intervalRef = useRef(null)

  // Start/Resume stopwatch
  const handleStart = () => {
    setIsRunning(true)
  }

  // Pause stopwatch
  const handlePause = () => {
    setIsRunning(false)
  }

  // Reset stopwatch
  const handleReset = () => {
    setIsRunning(false)
    setTime(0)
    setLaps([])
  }

  // Record lap time
  const handleLap = () => {
    if (time > 0) {
      setLaps(prevLaps => [...prevLaps, time])
    }
  }

  // Effect to handle timer interval
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 10) // Update every 10ms for smooth animation
      }, 10)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning])

  // Format time to display (MM:SS:MS)
  const formatTime = (milliseconds) => {
    const mins = Math.floor(milliseconds / 60000)
    const secs = Math.floor((milliseconds % 60000) / 1000)
    const ms = Math.floor((milliseconds % 1000) / 10)
    
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(ms).padStart(2, '0')}`
  }

  return (
    <div className="app-container">
      <div className="stopwatch-card">
        <h1 className="title">⏱️ Stopwatch</h1>
        
        {/* Timer Display */}
        <div className="timer-display">
          {formatTime(time)}
        </div>

        {/* Control Buttons */}
        <div className="button-group">
          {!isRunning ? (
            <button 
              className="btn btn-start" 
              onClick={handleStart}
              disabled={false}
            >
              {time === 0 ? 'Start' : 'Resume'}
            </button>
          ) : (
            <button 
              className="btn btn-pause" 
              onClick={handlePause}
            >
              Pause
            </button>
          )}
          
          <button 
            className="btn btn-lap" 
            onClick={handleLap}
            disabled={!isRunning}
          >
            Lap
          </button>
          
          <button 
            className="btn btn-reset" 
            onClick={handleReset}
            disabled={time === 0 && laps.length === 0}
          >
            Reset
          </button>
        </div>

        {/* Lap Times List */}
        {laps.length > 0 && (
          <div className="laps-container">
            <h2 className="laps-title">Lap Times</h2>
            <div className="laps-list">
              {laps.map((lapTime, index) => (
                <div key={index} className="lap-item">
                  <span className="lap-number">Lap {laps.length - index}</span>
                  <span className="lap-time">{formatTime(lapTime)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
