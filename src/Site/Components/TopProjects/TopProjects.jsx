import react, { useState } from 'react'
import styles from './TopProjects.module.css'
import ProjectButton from '../ProjectButton/ProjectButton.jsx'
import placeHolder from '../../../assets/placeholder.png'
import {AiOutlineMenu,AiOutlineClose} from 'react-icons/ai'

import EngineImage from '../../../assets/EngineLogo.png'
import NetImage from '../../../assets/Godot_icon.png'


const TopProjects = () =>{

    const [openA,setOpenA] = useState(false);
    const [openB,setOpenB] = useState(false);

    const NuttyEngine = <ProjectButton open = {setOpenA} image={EngineImage} w = {140} h = {100} projectName={"NuttyEngine"} tags={"C++"}></ProjectButton>
    const Net_Break = <ProjectButton open = {setOpenB} image = {NetImage} w = {140} h = {100} projectName={"Net-Break"} tags = {"Godot"}></ProjectButton>
    
 
    return(
        <div>
            <ul className = {styles.container}>
                <li> 
                    {NuttyEngine}
                </li>
                <li>
                    {Net_Break}
                </li>
            </ul>
     
            {openA ? <div className={styles.panel}>
                <div className={styles.close_btn} onClick={()=>{setOpenA(false)}}>
                    <AiOutlineClose size = {25}></AiOutlineClose>
                </div>                
            </div> : <></>}
            {openB ? <div className={styles.panel}>
                <div className={styles.close_btn} onClick={()=>{setOpenB(false)}}>
                    <AiOutlineClose size = {25}></AiOutlineClose>
                </div>                
            </div> : <></>}

        </div>
    )

}
export default TopProjects