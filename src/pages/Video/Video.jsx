import React from 'react'
import './Video.css'
import PlayVideo from '../../Components/PlayVideo/PlayVideo'
import Recommanded from '../../Components/Recommanded/Recommanded'

const Video = () => {
  return (
    <div className='play-container'>
      <PlayVideo/>
      <Recommanded/>
      
    </div>
  )
}

export default Video
