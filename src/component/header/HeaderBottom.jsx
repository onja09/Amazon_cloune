import React, { useEffect, useState } from 'react'
import { FaBars, FaCaretRight, FaChevronRight, FaTimes, FaUserCircle } from 'react-icons/fa'
import NavContent from './NavContent'
import {motion} from "framer-motion"
import { all } from 'axios'
import { useRef } from 'react'

function HeaderBottom() {
    const ref=useRef();
    const [sideBar, setSideBar] = useState(false);
    useEffect(()=>{
        document.body.addEventListener('click', (e)=>{
            if (e.target.contains(ref.current)) {
                setSideBar(false)
            }
        })
    },[ref, sideBar])
    return (
        <div>
            {/* All list start  */}
            <div className='w-full px-4 h-[36px] bg-amazon_light text-white flex items-center'>
                <ul className='flex items-center gap-2 text-sm tracking-wide'>
                    <li onClick={() => setSideBar(true)} className="headerHover">
                        <FaBars className='mr-1' />
                        All
                    </li>
                    <li className="headerHover hidden md:inline-flex">Today's Deals</li>
                    <li className="headerHover hidden md:inline-flex">Customer Service</li>
                    <li className="headerHover hidden md:inline-flex">Gift Cards</li>
                    <li className="headerHover hidden md:inline-flex">Registry</li>
                    <li className="headerHover hidden md:inline-flex">Sell</li>
                </ul>
            </div>

            {/* NavContent  */}
            {
                sideBar && (
                    <div className='w-full h-screen text-black fixed top-0 left-0 bg-amazon_blue bg-opacity-50 z-50'>
                        <div className='w-full h-full relative'>
                            <motion.div ref={ref} initial={{x:-500, opacity:0,}} animate={{x:0, opacity:1}} transition={{duration:0.5}} className='w-[70%] md:w-[350px] h-full bg-white border border-black relative'>
                                <div onClick={()=>setSideBar(false)} className='absolute top-0 -right-10 bg-white text-amazon_blue p-2 hover:bg-amazon_red hover:text-white font-200 duration-200 cursor-pointer'>
                                    <FaTimes />
                                </div>
                                <div className='w-full bg-amazon_light text-white py-2 px-6 flex items-center gap-4'>
                                    <FaUserCircle className='text-[1.3em]' />
                                    <h3 className='font-titleFont font-bold text-lg tracking-wide'>Hello, Sign In</h3>
                                </div>
                                <NavContent 
                                title="Digital Content & Devices" 
                                one="Amazon Music" 
                                two="Kindle E-readers & Books" 
                                three="Amazon Appostore" 
                                />
                                <NavContent 
                                title="Shop By Department" 
                                one="Electronics" 
                                two="Computers" 
                                three="Smart Home" 
                                />
                                <NavContent 
                                title="Programs & Features" 
                                one="Gift Cards" 
                                two="Amazon live" 
                                three="International Shopping" 
                                />
                                <NavContent 
                                title="Help & Settings" 
                                one="Your Account" 
                                two="Customer Service" 
                                three="Contact Us" 
                                />
                            </motion.div>
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export default HeaderBottom 