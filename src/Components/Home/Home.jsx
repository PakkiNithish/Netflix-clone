import React from 'react'
import './Home.css'
import NavBar from '../NavBar/NavBar'
import Hero from '../Hero/Hero'
import Footer from '../Footer/Footer'

const Home = () => {
    return (
        <div className='home'>
            <NavBar />
            <Hero />
            <Footer />
        </div>
    )
}

export default Home