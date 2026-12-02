import React from 'react'
import NavBar from './Components/NavBar/NavBar.jsx'
import Hero from './Components/Hero/Hero.jsx'
import AboutMe from './Components/AboutMe/AboutMe.jsx'
import TopProjects from './Components/TopProjects/TopProjects.jsx'
function App()
{
    return(
        <div>
            <NavBar/>
            <Hero/>
            <AboutMe/>
            <TopProjects/>
        </div>
    )
}

export default App