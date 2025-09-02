import React from 'react'
import { footerBottomItem } from '../../constants'

function FooterBottom() {
  return (
    <div className='w-full bg-footerBottom'>
      <div className='max-w-5xl mx-auto py-8 pl-4 sm:pl-6 lgl:pl-0'>
        <div className='w-full grid sml:place-items-center items-start grid-cols-3 md:grid-cols-5 mdl:grid-cols-6 lgl:grid-cols-7 gap-3 mx-auto text-gray-400'>
          {
            footerBottomItem.map((item)=>(
              <div className='group cursor-pointer' key={item._id}>
                <h3 className='footerBottomTitle'>{item.title}</h3>
                <p className='footerBottomText'>{item.des}</p>
              </div>
            ))
          }
        </div>
      </div>
        <p className='w-full text-sm text-white bg-amazon_red py-4 text-center'>Create by <span className='text-lightText'>onjalahe@gmail.com</span></p>
    </div>
  )
}

export default FooterBottom