import React from 'react'
import FooterMiddleList from './FooterMiddleList'
import { middleList } from '../../constants'

function FooterMiddle() {
    return (
        <div className='w-full bg-amazon_light text-white'>
            <div className='w-full border-b-[1px] border-gray-500 px-3 py-10'>
                <div className='w-full md:w-[80%] lgl:max-w-5xl mx-auto text-gray-300 flex items-start md:justify-between justify-center gap-4 flex-wrap'>
                    {
                        middleList.map((item) => (
                            <FooterMiddleList
                                key={item._id}
                                title={item.title}
                                listItem={item.listItem}
                            />
                        ))
                    }
                </div>
            </div>
            <div className='w-full flex gap-6 items-center justify-center py-6'>
                <div>
                    <img className='w-20 pt-3' src="./img/logo2.png" alt="" />
                </div>
                <div className='flex gap-2'>
                    <p className='flex gap-1 items-center justify-center border boder-gray-500 hover:border-amazon_yellow cursor-pointer duration-200 px-2 py-1'>
                        English
                    </p>
                </div>
                <div className='flex gap-1 items-center justify-center border boder-gray-500 hover:border-amazon_yellow cursor-pointer duration-200 px-2 py-1'>
                    <img className='w-8' src="./img/mada.png" alt="" />
                    <span>Malagasy</span>
                </div>
            </div>
        </div>
    )
}

export default FooterMiddle