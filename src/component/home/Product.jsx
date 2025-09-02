import React, { useEffect, useRef, useState } from 'react'
import { products } from '../../constants'
import { FaArrowAltCircleRight, FaCartPlus, FaDice, FaHeart, FaStar } from 'react-icons/fa'
import { addToCart } from '../../redux/AmazonSlice'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../config/firebase";

function Product() {
    const [user, setUser] = useState(null)
    const [showLog, setShowLog] = useState(false)
    const dispatch = useDispatch()
    const ref = useRef();

    useEffect(() => {
        document.body.addEventListener('click', (e) => {
            if (e.target.contains(ref.current)) {
                setShowLog(false)
            }
        })
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, [ref, showLog]);

    const add = (item) => addToCart({
        id: item.id,
        titre: item.titre,
        img: item.img,
        desc: item.desc,
        prix: item.prix,
        category: item.category,
        quantity: item.quantity
    })

    return (
        <div className='w-full flex items-center justify-center -mt-20 lgl:-mt-36 py-6 px-4'>
            <div className='max-w-screen-2xl grid grid-col-1 md:grid-cols-2 lgl:grid-cols-3 gap-4 mdl:gap-10 mx:grid-cols-4 mx-auto place-content-center'>
                {
                    products.map((item) => (
                        <div className=' group bg-white w-[320px] h-auto border-[1px] border-gray-200 py-6 z-30 hover:border-transparent shadow-none hover:shadow-testShadow duration-200 relative flex flex-col gap-3'>
                            <span className='text-xs font-semibold capitalize italic text-gray-500 absolute top-2 right-2 '>{item.category}</span>
                            <div className='w-full h-auto flex justify-center relative'>
                                <img className='w-60 h-64' src={process.env.PUBLIC_URL + item.img} alt="image" />
                                <ul className='z-10 w-full h-36 bg-gray-100 absolute -bottom-[160px] group-hover:bottom-0 duration-700 flex flex-col items-end justify-center gap-2 px-2'>
                                    <li className='productLi'>Compare
                                        <span>
                                            <FaDice />
                                        </span>
                                    </li>
                                    <li className='productLi'>
                                        Add to Cart
                                        <span>
                                            <FaCartPlus />
                                        </span>
                                    </li>
                                    <li className='productLi'>View Details
                                        <span>
                                            <FaArrowAltCircleRight />
                                        </span>
                                    </li>
                                    <li className='productLi'>
                                        Add to wish List
                                        <span>
                                            <FaHeart />
                                        </span>
                                    </li>
                                </ul>
                            </div>
                            <div className='px-4 z-20 bg-white'>
                                <div className='flex items-center justify-between'>
                                    <h2 className='text-xl font-semibold'>{item.titre.substring(0, 18)}</h2>
                                    <span className='text-sm font-bold text-gray-600'>${item.prix}</span>
                                </div>
                                <p >{item.desc.substring(0, 100)}...</p>
                                <div className='flex items-center gap-1 pt-2 text-yellow-500'>
                                    <FaStar className='text-[1.3em]' />
                                    <FaStar className='text-[1.3em]' />
                                    <FaStar className='text-[1.3em]' />
                                    <FaStar className='text-[1.3em]' />
                                    <FaStar className='text-[1.3em]' />
                                </div>
                                <button onClick={user ? (() => dispatch(add(item))) : (() => setShowLog(true))} className='w-full font-medium text-base bg-gradient-to-tr from-yellow-400 to-yellow-200 hover:from-yellow-300 hover:to-yellow-400 border-[1px] border-yellow-500 hover:border-yellow-700 active:bg-gradient-to-bl active:from-yellow-400 active:to-yellow-500 duration-200 py-1.5 rounded-md mt-3'
                                >Add to cart
                                </button>
                            </div>
                        </div>
                    ))
                }
            </div>
            {
                showLog &&
                <div ref={ref} className='w-full h-full z-50 fixed top-0 left-0 bg-[#00000071] flex items-center justify-center'>
                    <div className='p-10 bg-white text-center flex flex-col gap-3 rounded-ms'>
                        <div className="w-full">
                            <img className='min-w-[90px] h-9 mx-auto' src="./img/logo2.png" alt="image" />
                        </div>
                        <p>Authenticate you please</p>
                        <Link to='/signin'><button className='btn-primary px-3'>sign in</button></Link>
                    </div>
                </div>
            }
        </div>
    )
}

export default Product