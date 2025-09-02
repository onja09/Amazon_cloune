import React from 'react'

function FooterMiddleList({title, listItem}) {
    return (
            <div className='w-[225px] xl:w-auto'>
                <h3 className='text-white text-base font-semibold mb-3'>{title}</h3>
                <ul>
                    {
                        listItem.map((item)=> item.listData.map((data,index)=>(

                            <li key={index} className='footerHover'>{data}</li>
                        )))
                    }
                    
                </ul>
            </div>
    )
}

export default FooterMiddleList