import React from 'react'
import './PlayVideo.css'
import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png'
import user_profile from '../../assets/user_profile.jpg'

const PlayVideo = () => {
  return (
    <div className='play-video'>
        <video src={video1} controls autoPlay muted></video>
        <h3>Best YouTube Channel To Learn Web Development</h3>
        <div className="play-video-info">
            <p>1532 Views &bull; 5 days ago</p>
            <div>
                <span><img src={like} alt="" />125</span>
                <span><img src={dislike} alt="" />12</span>
                <span><img src={share} alt="" />Share</span>
                <span><img src={save} alt="" />Save</span>
            </div>
        </div>
        <hr />

        <div className="publisher">
            <img src={jack} alt="image" />
            <div>
                <p>Greatstack</p>
                <span>1M Subscribers</span>
            </div>
            <button>Subscribe</button>
        </div>
        <div className="vid-description">
            <p>Channel that makes learning Easy</p>
            <p>Subscribe GreatStack to wach More Tutorials on Web Development</p>
            <hr />
            <h4>120 Comments</h4>
            <div className="comment">
                <img src = {user_profile} alt=''/>
                <div>
                    <h3>Jack Nicholson <span>1 day ago</span></h3>
                    <p>Crazy how much effort you put into this, really appreciate it!</p>
                    <div className="comment-action">
                        <img src={like} alt="like image" />
                        <span>283</span>
                        <img src={dislike} alt="" />
                    </div>
                </div>
            </div>
             <div className="comment">
                <img src = {user_profile} alt=''/>
                <div>
                    <h3>LearningWithAli <span>1 day ago</span></h3>
                    <p>Not gonna lie, this helped me more than I thought it would</p>
                    <div className="comment-action">
                        <img src={like} alt="like image" />
                        <span>933</span>
                        <img src={dislike} alt="" />
                    </div>
                </div>
            </div>
             <div className="comment">
                <img src = {user_profile} alt=''/>
                <div>
                    <h3>DesignJunkie <span>1 day ago</span></h3>
                    <p>The editing is so smooth, love the flow</p>
                    <div className="comment-action">
                        <img src={like} alt="like image" />
                        <span>433</span>
                        <img src={dislike} alt="" />
                    </div>
                </div>
            </div>
             <div className="comment">
                <img src = {user_profile} alt=''/>
                <div>
                    <h3>HamzaTechie <span>1 day ago</span></h3>
                    <p>Respect for putting out such quality content consistently</p>
                    <div className="comment-action">
                        <img src={like} alt="like image" />
                        <span>239</span>
                        <img src={dislike} alt="" />
                    </div>
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default PlayVideo
