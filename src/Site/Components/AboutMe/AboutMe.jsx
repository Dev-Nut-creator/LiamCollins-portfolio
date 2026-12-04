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
                        Profile
                    </div>
                </button>
            </div>
            {abtState ? <div className={styles.textSection}>
                <div className={styles.textBody}>
                        <div className={styles.heading}>
                            About Me
                        </div>
                        <p>
                            Passionate about Engine Systems/tools programming and looking for a role that can give me an oportunity to challenge myself and explore the intricate and complex functionality of game engines. 
                            My work aims to focus on developement areas tied to gameplay or physics systems but can expand to rendering with 
                            emphasis on the lower level implementations that can be made to improve or add features. 
                            I want to be able to create elegant and accessible solutions for other developers to ease developement proccesses and expand my own understanding of existing frameworks to continue to develop on my own.
                        </p>
                </div>
            </div>: <></>}
        
            
        </div>
    )

}
export default AboutMe