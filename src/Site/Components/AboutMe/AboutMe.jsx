import react, { useState } from 'react'
import styles from './AboutMe.module.css'

const AboutMe = () =>
{
    const [abtState,setAbtState] = useState(false);
    return(
        <div>
            <div className={styles.buttonContainer}>
                <button className={styles.button} onClick = {() => setAbtState(!abtState)}>
                    <div className={styles.buttonText}>
                        About Me
                    </div>
                </button>
            </div>
            {abtState ? <div className={styles.textSection}><div className={styles.textBody}/></div>: <></>}
        
            
        </div>
    )

}
export default AboutMe