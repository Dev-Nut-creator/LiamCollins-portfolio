import react from 'react'
import styles from './Hero.module.css'
import Profile from '../../../assets/placeholder.png'

const Hero = () =>{

    return(
        <div className = {styles.heroContainer}>
            <div className={styles.hero} style = {{backgroundImage : `url(${Profile})`}}>

            </div>
        </div>
    )

}
export default Hero