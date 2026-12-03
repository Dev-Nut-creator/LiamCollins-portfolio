import React , {useState} from 'react'
import styles from './AllProjects.module.css'
import {AiOutlineMenu,AiOutlineClose,AiOutlineSearch,AiOutlineUser} from 'react-icons/ai'
import ProjectButton from '../ProjectButton/ProjectButton'
import placeHolder from '../../../assets/placeholder.png'
const AllProjects = () => {

    const [openA,setOpenA] = useState(false);
    const [openB,setOpenB] = useState(false);

    return(
            <div className = {styles.allMenu}>
                <ul className={styles.grid}>
                    <li>
                        <ProjectButton open = {setOpenA} image={placeHolder} w = {140} h = {100} projectName={"Shut-Under"} tags={"C++"}/>
                    </li>
                    <li>
                        <ProjectButton open = {setOpenB} image={placeHolder} w = {140} h = {100} projectName={"Clownin-Around"} tags={"C++"}/>
                    </li>

                </ul>
            </div>
        )

    }

export default AllProjects

    // <header className={styles.navbar}>
    //         <nav>
    //             <ul className = {nav ? [styles.menu,styles.active].join(' ') : styles.menu}>
    //                 <li>
    //                     <a href="/">Download CV</a>
    //                 </li>
    //                 <li>
    //                     <a href="/">All Projects</a>
    //                 </li>
    //             </ul>
    //         </nav>
    //         <div onClick ={()=>setNav(!nav)} className={styles.mobile_btn}>
    //             {nav ? <AiOutlineClose size = {25}/> :<AiOutlineMenu size ={25}/> }
                
                
    //         </div>
    //         </header>