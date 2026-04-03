import React from 'react'
import BannerImg from '../assets/Banner_img.jpeg'

const Banner = () => {
  return (
    <div className='Banner'>
      <img src={BannerImg} alt="" />
      <div className="BannerText">
        <h1>Choose Your Stream With Confidence</h1>
        <p>
The 10th boards are done. What's next?<br></br> Brain Route helps you discover your ideal academic<br></br> path, connect with top-rated local teachers, and <br></br> get real-world career advice from the experts.</p>
      </div>
    </div>
  )
}

export default Banner
