import React from 'react'
import NavBar from './Components/NavBar/NavBar.jsx'
import Hero from './Components/Hero/Hero.jsx'
import AboutMe from './Components/AboutMe/AboutMe.jsx'
import TopProjects from './Components/TopProjects/TopProjects.jsx'
import Divider from './Components/Divider/Divider.jsx'
import Find from './Components/Find/Find.jsx'
function App()
{
    return(
        <div>
            <NavBar/>
            <Hero/>
            <AboutMe/>
            <Divider/>
            <TopProjects/>
            <Find/>
        </div>
    )
}

export default App