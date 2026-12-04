import React, { useState } from 'react'
import styles from './Find.module.css'

const Card = ({image,tags,name}) =>{

    const [open, setOpen] = useState(false)
    return(
        <div className={styles.card} onClick = {()=>{setOpen(!open)}}>
            <img src = {image}></img>
            <p>{name}</p>
            <p>{tags}</p>


            { open ? 
                <div className={styles.card_panel}>
                    panel
                </div> 
            : <></>}
        </div>
    )
}

export default Card