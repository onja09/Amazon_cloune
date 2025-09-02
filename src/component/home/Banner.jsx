import React, { useState } from 'react'
import Slider from 'react-slick'
import { bannerItem } from '../../constants';

function Banner() {
    const [dotActive, setDotActive] = useState(0);
    const Settings = {
        dots: true,
        infinite: true,
        autoplay: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        beforeChange: (prev, next) => {
            setDotActive(next)
        },

        appendDots: (dots) => (
            <div
                    style={{
                        position: "absolute",
                        top: "72%",
                        left: "0",
                        transform: "translate(-50% 50%)",
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}>
                        <div
                            style={
                                {
                                    width: "210px"
                                }
                            }>
                    <ul style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}>
                        {dots}
                    </ul>
                </div>
            </div>
        ),
        customPaging: (i) => (
            <div
                style={
                    i === dotActive ? {
                        width: "31px",
                        height: "31px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        transform: "scaleY(1.05)",
                        background: "#000",
                        padding: "7px 0 8px",
                        cursor: "pointer",
                        border: "1px solid #f59f2e",
                    } : {
                        width: "30px",
                        height: "30px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        background: "#232F3E",
                        padding: "7px 0 8px",
                        cursor: "pointer",
                        border: "1px solid red",
                    }
                }>
                {i + 1}
            </div>
        )
    }
    return (
        <div className='w-full'>
            <div className='w-full h-[390px] sml:h-[480px] md:h-[500px] lg:h-[550px] lgl:h-[650px] xl:h-[700px] relative'>
                <Slider {...Settings}>
                    {
                        bannerItem.map((item) => (

                            <div className='relative'>
                                <img className='w-full h-[390px] sml:h-[480px] md:h-[500px] lg:h-[550px] lgl:h-[650px] xl:h-[700px]' src={process.env.PUBLIC_URL + item.img} alt="" />
                                <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-[#ffffff30] via-[#ffffffa8] to-gray-100">
                                    <div className='absolute top-[2%] left-[30px] md:top-[5%] md:left-[40px] lg:top-[10%] lg:left-[60px] w-[200px] md:w-[250px] p-6'>
                                        <h2 className='text-center text-[1.5em] sml:text-[2em] font-bold py-2 text-amazon_blue bg-amazon_yellow'>{item.promBtn}</h2>
                                        <h3 className='text-[1.1em] sml:text-[1.5em] font-semibold flex flex-col'>{item.title1} <span className='text-amazon_red -mt-2'>{item.title2}</span></h3>
                                        <p className='text-[1.1em] sml:text-[1.5em] font-semibold flex flex-col'>{item.desc1} <span className='text-amazon_red -mt-2'>{item.desc2}</span></p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </Slider>
            </div>
        </div>
    )
}

export default Banner