import React , {useState} from 'react'
import styles from './Banner.module.css'
import bannerImg from '../../../assets/Banner.png'

const Banner = () => {
        return(
            <div className={styles.container}>
                <img src = {bannerImg}></img>
                <h1>Liam Collins</h1>
            </div>
        )

    }

export default Banner