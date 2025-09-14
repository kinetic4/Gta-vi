import React from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { useState } from 'react';
import 'remixicon/fonts/remixicon.css'

const App = () => {

  let [showContent, setShowContent] = useState(false)

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to('.vi-mask-group', {
      rotate: 10,
      duration: 2,
      ease: 'Power4.easeInOut',
      transformOrigin: '50% 50%'
    }).to('.vi-mask-group', {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: 'Expo.easeInOut',
      transformOrigin: '50% 50%', 
      opacity: 0,
      onUpdate: function(){
        if (this.progress() >= .9) {
          setShowContent(true);
          this.kill();
        }
      }
    })
  })

  useGSAP(() => {
    if(!showContent) return;

    gsap.to('.main', {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: '-1',
      ease: "Expo.easeInOut"
    })

    gsap.to('.sky', {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: '-.8',
      ease: "Expo.easeInOut"
    })

    gsap.to('.background', {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: '-.8',
      ease: "Expo.easeInOut"
    })

    gsap.to('.character', {
      scale: 1,
      x: '-50%',
      bottom:'-40%',
      rotate: 0,
      duration: 2,
      delay: '-.8',
      ease: "Expo.easeInOut"
    })


    const main = document.querySelector('.main')

    main?.addEventListener('mousemove', function(e) {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to('.imagesdiv .text', {
        x: `${ xMove * 0.4}%`
      })  
      gsap.to('.sky', {
        x: xMove
      })
      gsap.to('.background', {
        x: xMove
      })
    })
  }, [showContent])

  return (
   <>
   {!showContent && (
     <div className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-[#000]">
     <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
  <defs>
    <mask id="viMask">
      <rect width="100%" height="100%" fill="black" />
      <g className="vi-mask-group">
        <text
          x="50%"
          y="50%"
          fontSize="250"
          textAnchor="middle"
          fill="white"
          dominantBaseline="middle"
          fontFamily="Arial Black"
        >
          VI
        </text>
      </g>
    </mask>
  </defs>
  <image
    href="./bg.png"
    width="100%"
    height="100%"
    preserveAspectRatio="xMidYMid slice"
    mask="url(#viMask)"
  />
</svg>
      </div>
   )}
      {showContent && (
        <div className='main w-full rotate-[-10deg] scale-[1.4]'>
          <div className='landing overflow-hidden relative w-full h-screen bg-black'>
            <div className='navbar absolute top-0 left-0 z-[10] w-full  py-10 px-10'>
              <div className="logo flex gap-7">
                <div className="lines flex flex-col gap-[5px]">
                  <div className="line w-15 h-1.5 bg-white"></div>
                  <div className="line w-8 h-1.5 bg-white"></div>
                  <div className="line w-5 h-1.5 bg-white"></div>
                </div>
                <h3 className=' text-3xl -mt-[8px] leading-none text-white'>Rockstar</h3>
              </div>
            </div>
            <div className='imagesdiv relative overflow-hidden w-full h-screen'>
              <img className='absolute sky scale-[1.2] rotate-[-20deg] top-0 left-0  w-full h-full object-cover' src="/sky.png" alt="sky" />
              <img className='absolute background scale-[1.4] rotate-[-3deg] top-0 left-0 w-full h-full object-cover' src="/bg.png" alt="bg" />
              <div className="text absolute text-white flex flex-col gap-2 top-20 left-1/2 -translate-x-1/2">
                <h1 className='text-[9rem] leading-none -ml-35'>Grand</h1>
                <h1 className='text-[9rem] leading-none  ml-10'>theft</h1>
                <h1 className='text-[9rem] leading-none -ml-35'>auto</h1>
              </div>
              <img className='absolute character -bottom-[120%] left-1/2 -translate-x-1/2 scale-[2] rotate-[-20deg]' src="/girlbg.png" alt="girl" />
            </div>
            <div className='btmbar absolute text-white bottom-0 left-0 w-full py-15 px-10 bg-gradient-to-t from-black to-transparent'>
              <div className='flex gap-4 items-center'>
              <i className="text-3xl ri-arrow-down-line"></i>
              <h3 className='text-lg font-[Helvetica_Now_Display]'>Scroll down</h3>
              </div>
              <img className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[50px]' src="/ps5.png" alt="ps5" />
            </div>
          </div>
          <div className='w-full bg-black flex items-center justify-center px-10 h-screen '>
            <div className="cntnr flex text-white w-full h-[80%] ">
            <div className="limg relative w-1/2 h-full">
              <img className='absolute scale-[1.1] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ' src="/imag.png" alt="" />
            </div>
            <div className="rimg w-[80%] py-20">
              <h1 className='text-7xl'>Still Running</h1>
              <h1 className='text-7xl'>Not Hunting</h1>
              <p className='mt-10 text-xl font-[Helvetica_Now_Display]'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt nam aut voluptatem officia fugiat rerum consectetur aspernatur placeat. Ullam accusamus iusto ut in.
              </p>
              <p className='mt-3 text-xl font-[Helvetica_Now_Display]'>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Adipisci obcaecati recusandae provident omnis.
              </p>
              <p className='mt-10 text-xl font-[Helvetica_Now_Display]'>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Adipisci obcaecati recusandae provident omnis.Adipisci obcaecati recusandae provident omnis
              </p>
              <button className='bg-yellow-500 px-10 py-10 text-3xl text-black mt-10'>Download Now</button>
            </div>
            </div>
           
          </div>
        </div>
      )}
   </>
  )   
}


export default App