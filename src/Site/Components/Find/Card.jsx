import React from 'react'
import styles from './Find.module.css'

const Card = ({image,tags,name}) =>{

    return(
        <div className={styles.card}>
            <img src = {image}></img>
            <p>{name}</p>
            <p>{tags}</p>
        </div>
    )
}

export default Card