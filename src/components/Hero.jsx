import React, { useEffect, useRef } from 'react'

const Hero = () => {

    const videoRef = useRef();

    useEffect(() => {
        if(videoRef.current) videoRef.current.playbackRate = 2;
    },[]);



    return (
        <section id ="hero">
            <div>
                <h1>MacBook Pro</h1>
                <img src='/title.png' alt='MacBook Title' />
            </div>

            <video ref={videoRef} src='/videos/hero.mp4' autoPlay muted playsInline />

            <button>Buy</button>

            <p>From $1999.00 or $83.29/mo.per month for 24 mo.</p>

        </section>

    )
}

export default Hero
