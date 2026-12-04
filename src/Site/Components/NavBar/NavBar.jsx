import React , {useState} from 'react'
import styles from './NavBar.module.css'
import {AiOutlineMenu,AiOutlineClose,AiOutlineSearch,AiOutlineUser} from 'react-icons/ai'
import AllProjects from '../AllProjects/AllProjects'
import Banner from '../Banner/Banner'
import linkedinLogo from '../../../assets/linkedin-logo.png'
import GithubLogo from '../../../assets/GithubLogo.png'

const NavBar = () => {
    const [nav,setNav] = useState(false)
    const [all,setAll] = useState(false)

        return(
        <div>
            <header className={styles.navbar}>
                <nav>
                    <Banner></Banner>
                    <ul className = {nav ? [styles.menu,styles.active].join(' ') : styles.menu}>
                        <li>
                            <button className={styles.button} onClick={()=>{window.open("https://drive.google.com/file/d/1C0brizohHxUNw9-HLZVNEGbQZ-QIuHeq/view?usp=sharing")}}>Download CV</button>
                        </li>
                        <li>
                            <button className={styles.button} onClick={()=>setAll(!all)}>Game Jams</button>
                        </li>
                        <li>
                            <button className={styles.button} onClick={()=>window.open("https://www.linkedin.com/in/liam-collins-5192552b8/")}>
                                <div className={styles.button_img_ctr}>
                                    <img src = {linkedinLogo}></img>
                                </div>
                            </button>
                        </li>
                        <li>
                            <button className={styles.button} onClick={()=>window.open("https://github.com/Dev-Nut-creator")}>
                                <div className={styles.button_img_ctr}>
                                    <img src = {GithubLogo}></img>
                                </div>
                            </button>
                        </li>
                    </ul>
                </nav>
                <div onClick ={()=>{setNav(!nav); if(all) setAll(false);}} className={styles.mobile_btn}>
                    {nav ? <AiOutlineClose size = {25}/> :<AiOutlineMenu size ={25}/>}
                </div>
            </header>
            {all ? <AllProjects> </AllProjects>: <></>}
            {all ? <div onClick={()=>{setAll(!all)}} className= {styles.alt_mobile_btn}>
                <AiOutlineClose size = {25}/>
            </div>:<></>}
            

        </div>
        )

    }

export default NavBar

