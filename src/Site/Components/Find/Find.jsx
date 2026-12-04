import React from 'react'
import styles from './Find.module.css'
import Card from './Card.jsx'

import {Navigation,Pagination,Scrollbar,A11y} from 'swiper/modules';
import {Swiper,SwiperSlide} from 'swiper/react';

import 'swiper/css'
import 'swiper/css/navigation'

import PlaceHolder from '../../../assets/placeholder.png'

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
                    spaceBetween={0}
                    slidesPerView={1}
                    navigation
                    breakpoints={{
                 // when window width is >= 320px
                        320: {
                        slidesPerView: 2,
                        spaceBetween: 20
                        },
                        // when window width is >= 480px
                        480: {
                        slidesPerView: 3,
                        spaceBetween: 30
                        },
                        // when window width is >= 640px
                        640: {
                        slidesPerView: 3,
                        spaceBetween: 40
                        }
                    }}
                    onSlideChange={() => console.log('slide change')}
                    onSwiper={(swiper) => console.log(swiper)}
                >
                    <SwiperSlide><Card image = {PlaceHolder} tags = "C++ | PS5" name = "Dalek Survivor"/></SwiperSlide>    
                    <SwiperSlide><Card image = {PlaceHolder} tags = "C++ | UE5" name = "Pulbere"/></SwiperSlide>    
                    <SwiperSlide><Card image = {PlaceHolder} tags = "Godot | WIP" name = "Protolike"/></SwiperSlide>    
                    <SwiperSlide><Card image = {PlaceHolder} tags = "C++ | SFML" name = "GreedyCells"/></SwiperSlide>    
                    

                </Swiper>
            </div>

        </div>
    )
}

export default Find