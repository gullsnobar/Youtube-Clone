import React from 'react'
import { Link } from 'react-router-dom'
import './Feed.css'

import thumbnail1 from '../../assets/thumbnail1.png'
import thumbnail2 from '../../assets/thumbnail2.png'
import thumbnail3 from '../../assets/thumbnail3.png'
import thumbnail4 from '../../assets/thumbnail4.png'
import thumbnail5 from '../../assets/thumbnail5.png'
import thumbnail6 from '../../assets/thumbnail6.png'
import thumbnail7 from '../../assets/thumbnail7.png'
import thumbnail8 from '../../assets/thumbnail8.png'

const Feed = () => {
  return (
    <div className="feed">

      {/* --- First 8 Cards --- */}
      <Link to={`/video/20/4521`} className='card'>
        <img src={thumbnail1} alt="image" />
        <h2>Best Channel to learn coding that help you to be a Web Developer</h2>
        <h3>Greatstack</h3>
        <p>15K views &bull; 2 days ago</p>
      </Link>

      <div className='card'>
        <img src={thumbnail2} alt="image" />
        <h2>Learn HTML & CSS from Scratch</h2>
        <h3>CodeWithHarry</h3>
        <p>120K views • 1 week ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail3} alt="image" />
        <h2>Master JavaScript in 30 Days</h2>
        <h3>Apna College</h3>
        <p>89K views • 3 days ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail4} alt="image" />
        <h2>React Crash Course for Beginners</h2>
        <h3>Greatstack</h3>
        <p>65K views • 5 days ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail5} alt="image" />
        <h2>Responsive Web Design Tutorial</h2>
        <h3>Traversy Media</h3>
        <p>200K views • 2 weeks ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail6} alt="image" />
        <h2>Learn Tailwind CSS Step by Step</h2>
        <h3>The Net Ninja</h3>
        <p>40K views • 4 days ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail7} alt="image" />
        <h2>Full Stack Development Roadmap</h2>
        <h3>freeCodeCamp</h3>
        <p>1M views • 1 month ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail8} alt="image" />
        <h2>10 JavaScript Projects for Practice</h2>
        <h3>TechWithTim</h3>
        <p>150K views &bull; 7 days ago</p>
      </div>

      {/* --- Duplicate 8 Cards (to make 16 total) --- */}
      <Link to={`/video/20/4521`} className='card'>
        <img src={thumbnail1} alt="image" />
        <h2>Best Channel to learn coding that help you to be a Web Developer</h2>
        <h3>Greatstack</h3>
        <p>15K views &bull; 2 days ago</p>
      </Link>

      <div className='card'>
        <img src={thumbnail2} alt="image" />
        <h2>Learn HTML & CSS from Scratch</h2>
        <h3>CodeWithHarry</h3>
        <p>120K views • 1 week ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail3} alt="image" />
        <h2>Master JavaScript in 30 Days</h2>
        <h3>Apna College</h3>
        <p>89K views • 3 days ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail4} alt="image" />
        <h2>React Crash Course for Beginners</h2>
        <h3>Greatstack</h3>
        <p>65K views • 5 days ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail5} alt="image" />
        <h2>Responsive Web Design Tutorial</h2>
        <h3>Traversy Media</h3>
        <p>200K views • 2 weeks ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail6} alt="image" />
        <h2>Learn Tailwind CSS Step by Step</h2>
        <h3>The Net Ninja</h3>
        <p>40K views • 4 days ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail7} alt="image" />
        <h2>Full Stack Development Roadmap</h2>
        <h3>freeCodeCamp</h3>
        <p>1M views • 1 month ago</p>
      </div>

      <div className='card'>
        <img src={thumbnail8} alt="image" />
        <h2>10 JavaScript Projects for Practice</h2>
        <h3>TechWithTim</h3>
        <p>150K views &bull; 7 days ago</p>
      </div>

    </div>
  )
}

export default Feed
