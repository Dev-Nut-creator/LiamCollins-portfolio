import React , {useState} from 'react'
import styles from './NavBar.module.css'
import {AiOutlineMenu,AiOutlineClose,AiOutlineSearch,AiOutlineUser} from 'react-icons/ai'


const NavBar = () => {
    const [nav,setNav] = useState(false)
        return(
            <header className={styles.navbar}>
            <nav>
                <ul className = {nav ? [styles.menu,styles.active].join(' ') : styles.menu}>
                    <li>
                        <a href="/">Download CV</a>
                    </li>
                    <li>
                        <a href="/">All Projects</a>
                    </li>
                    <li>
                        <AiOutlineUser size = {25} style ={{marginTop: '6px'}}/>
                    </li>
                </ul>
            </nav>
            <div onClick ={()=>setNav(!nav)} className={styles.mobile_btn}>
                {nav ? <AiOutlineClose size = {25}/> :<AiOutlineMenu size ={25}/> }
                
                
            </div>
            </header>
        )

    }

export default NavBar