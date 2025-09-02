import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FaCheckCircle } from 'react-icons/fa';
import { decreQuantity, deleteItem, increQuantity, resetCart } from '../redux/AmazonSlice';

function Cart() {
    const dispacht = useDispatch();
    const products = useSelector((state) => state.amazonReducer.products);  
    let Total = 0
    if (products && products.length !== 0) {
        for (const item of products) {
            const itemsprix = item.prix * item.quantity;
            Total += itemsprix
        }
    }
    return (
        <div className='w-full bg-gray-100 pb-4 md:p-4'>
            <div className='w-full mx-auto h-full grid lgl:grid-cols-5 place-items-center md:place-items-start gap-8'>
                <div className='w-full h-full bg-white px-4 lgl:col-span-4'>
                    <div className='flex items-center justify-between border-b-[1px] border-b-gray-400 py-3'>
                        <h2 className='text-3xl font-medium'>Shopping Cart</h2>
                        <h4 className='text-xl font-normal hidden md:flex'>Subtitle</h4>
                    </div>
                    <div>
                        {
                            products.map((item) => (
                                <div key={item.id} className='w-full border-b-[1px] border-b-gray-300 py-4 md:px-4 flex items-center justify-center md:justify-between gap-6'>
                                    <div className='w-full flex items-center flex-col sml:flex-row gap-6'>
                                        <div className='w-[300px]'>
                                            <img className='w-[300px] h-[300px] object-contain' src={process.env.PUBLIC_URL + item.img} alt="photo" />
                                        </div>
                                        <div className='w-4/5 lgl:w-3/5'>
                                            <h2 className='font-semibold text-lg'>{item.titre}</h2>
                                            <p className='pr-10 text-sm'>{item.desc.substring(0, 200)}</p>
                                            <p className='text-base'>Unit Price <span className='font-semibold '>${item.prix}</span></p>
                                            <div className='bg-[#F0F2F2] flex items-center justify-center gap-1 w-24 py-1 text-center drop-shadow-lg rounded-md '>
                                                <p>Qty:</p>
                                                <p onClick={() => dispacht(decreQuantity(item))} className='cursor-pointer bg-gray-200 px-[6px] rounded-md hover:bg-gray-400 duration-300'>-</p>
                                                <p>{item.quantity}</p>
                                                <p onClick={() => dispacht(increQuantity(item))} className='cursor-pointer bg-gray-200 px-1 rounded-md hover:bg-gray-400 duration-300'>+</p>
                                            </div>
                                            <button onClick={() => dispacht(deleteItem(item.id))} className='bg-red-500 w-36 py-1 rounded-lg text-white mt-2 hover:bg-red-700 active:bg-red-900 duration-300'>Delete Item</button>
                                        </div>
                                    </div>
                                    <div className='border border-gray-300 p-1 hidden md:flex'>
                                        <p className='font-semibold text-lg italic'>${(item.prix * item.quantity).toFixed(2)}</p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    {products && products.length !== 0 && <div className='w-full py-4'>
                        <button onClick={() => dispacht(resetCart())} className='px-10 py-2 bg-red-500 hover:bg-red-600 active:bg-red-500
                        text-white text-lg font-semibold rounded-lg tracking-wide'>Clear Cart</button>
                    </div>}
                    {products && products.length == 0 && <h1 className='text-center text-3xl font-semibold py-5 text-amazon_red'>Nothing in Our Cart</h1>}
                </div>
                <div className='max-w-[250px] md:w-full h-56 bg-white col-span-1 flex items-center justify-center flex-col p-4'>
                    <div>
                        <p className='flex gap-2 items-start text-sm'>
                            <span><FaCheckCircle className='text-lg bg-white text-green-500 rounded-full mt-1' /></span>
                            your order qualifies for FREE Shipping Choose this option at checkout. See details....
                        </p>
                    </div>
                    <div>
                        <p className='font-semibold px-10 py-1 flex items-center gap-2'>
                            Total:<span className='text-lg font-bold'>${Total.toFixed(2)}</span>
                        </p>
                    </div>
                    <button className='w-full font-medium text-base bg-gradient-to-tr from-yellow-400 to-yellow-200 border hover:from-yellow-300 hover:to-yellow-100 
                    border-yellow-500 hover:border-yellow-700 active:bg-gradient-to-bl active:from-yellow-400 active:to-yellow-500 duration-200 py-1.5 rounded-md mt-3'>Proceed to Pay</button>
                </div>
            </div>
        </div>
    )
}

export default Cart