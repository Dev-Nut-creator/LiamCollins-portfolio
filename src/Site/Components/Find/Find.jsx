import React from 'react'
import styles from './Find.module.css'
import Card from './Card.jsx'

import {Navigation,Pagination,Scrollbar,A11y} from 'swiper/modules';
import {Swiper,SwiperSlide} from 'swiper/react';

import 'swiper/css'
import 'swiper/css/navigation'

import PlaceHolder from '../../../assets/placeholder.png'

import Pulbere from '../../../assets/PulbereLogo.png'
import ProtoLike from '../../../assets/Godot_icon.png'
import GreedyCells from '../../../assets/GreedyCells.png'

const Find = () =>{

    return(

        <div className={styles.find}>
            <div className={styles.heading}>
                <h1 >Other Projects</h1>
                <div className={styles.text}>

                </div>

            </div>
            <div className={styles.swiper}>
                <Swiper
                    modules={[Navigation,Pagination,Scrollbar,A11y]}
                    slidesPerView={3}
                    spaceBetween={10}
                    onSlideChange={() => console.log('slide change')}
                    onSwiper={(swiper) => console.log(swiper)}
                >
                    <SwiperSlide className={styles.swiper_slide}><Card image = {PlaceHolder} tags = "C++ | PS5" name = "Dalek Survivor"/></SwiperSlide>    
                    <SwiperSlide className={styles.swiper_slide}><Card image = {Pulbere} tags = "C++ | UE5" name = "Pulbere"/></SwiperSlide>    
                    <SwiperSlide className={styles.swiper_slide}><Card image = {ProtoLike} tags = "Godot | WIP" name = "Protolike"/></SwiperSlide>    
                    <SwiperSlide className={styles.swiper_slide}><Card image = {GreedyCells} tags = "C++ | SFML" name = "GreedyCells"/></SwiperSlide>    
                    

                </Swiper>
            </div>

        </div>
    )
}

export default Find