import react, { useState } from 'react'
import styles from './ProjectButton.module.css'
import { AiOutlineMenu,AiOutlineClose } from 'react-icons/ai';

const ProjectButton = ({projectName,tags,image,w,h , open}) =>
{
    return(
        <div>
            <button className={styles.button} onClick = {() => open(true)}>
                    {/* <img src = {image} width = {w} height = {h} alt = 'error'></img> */}
                    <div className={styles.buttonImage} style = {{backgroundImage: `url(${image})`}}>

                    </div>
                    <div className= {styles.header}>
                        {projectName}
                    </div>
                    <div className={styles.tags}>
                        {tags}
                    </div>
            </button>
        </div>
    )

}
export default ProjectButton