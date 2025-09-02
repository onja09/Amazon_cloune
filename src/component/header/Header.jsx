import React, { useEffect } from 'react'
import { useState } from 'react'
import { FaCaretDown, FaCartPlus, FaMapMarkerAlt, FaSearch } from 'react-icons/fa'
import { allItems } from '../../constants'
import HeaderBottom from './HeaderBottom';
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../config/firebase";
import { resetCart } from '../../redux/AmazonSlice';

const Header = () => {
  const [showConf, setShowConf] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [user, setUser] = useState(null);
  const products = useSelector((state) => state.amazonReducer.products);

  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const navigate = useNavigate();
  const logoutSubmit = async (e) => {
    e.preventDefault();
    await signOut(auth);
    dispatch(resetCart());
    navigate('/signin');
  }

  return (
    <div className='w-full bg-amazon_red sticky top-0 z-50'>
      <div className='max-w-container mx-auto text-white px-4 py-3 flex items-center justify-center gap-4'>

        {/* logo */}
        <Link to='/'>
          <div className="headerHover">
            <img className='min-w-[90px] h-9 mt-2' src="./img/logo2.png" alt="image" />
          </div>
        </Link>

        {/* delivre && location  */}
        <div className='headerHover hidden mdl:flex items-center'>
          <FaMapMarkerAlt className='text-light' />
          <p className='text-sm text-lightText font-light flex flex-col ml-1'>Delivre to
            <span className='text-sm font-semibold -mt-1 text-white'>Oman</span></p>
        </div>

        {/* search */}
        <div className='h-10 rounded-md hidden lgl:flex flex-grow relative'>
          <span onClick={() => setShowAll(!showAll)} className='flex items-center content-center justify-center w-14 h-full bg-gray-200 hover:bg-gray-300 border-2 cursor-pointer duration-300 text-sm text-amazon_black font-titleFont rounded-tl-md rounded-bl-md'>
            All
            <span className='w-3 h-3'>
              <FaCaretDown className='mx-1' />
            </span>
          </span>
          {showAll && (
            <div>
              <ul className='absolute w-56 h-80 top-10 left-0 overflow-y-scroll scroll-w-thin overflow-x-hidden 
              bg-white border-[1px] border-amazon_black text-black p-2 flex-col gap-1 z-50 scrollBar-thin'>
                {
                  allItems.map((item) => (
                    <li key={item._id} className='pb-1 border-b-[1px] font-bodyFont border-transparent hover:border-amazon_black tracking-wide font-titleFont cursor-pointer duration-300'>
                      {item.title}
                    </li>
                  ))
                }
              </ul>
            </div>
          )}
          <input className='h-full text-base text-amazon_black flex-grow outline-none border-none px-2' type="text" />
          <span className='w-12 h-full flex items-center justify-center bg-amazon_yellow hover:bg-[#f3a847] duration-300 
          text-amazon_black cursor-pointer rounded-tr-md rounded-br-md'>
            <FaSearch />
          </span>
        </div>

        {/* Account  */}
        {user &&
          <div onClick={() => setShowConf(true)} className='headerHover text-sm flex-col items-start'>
            <p className='text-ms sml:text-xs text-white sml:text-lightText font-light capitalize'>Hello,<span className='ml-1 font-bold'>{user.displayName}</span></p>
            <p className='hidden sml:flex items-center justify-center font-bold font-ms'>Logout <span className='w-3 h-3 ml-1'><FaCaretDown /></span></p>
          </div>
        }
        {!user &&
          <Link to='/signin'>
            <div className='headerHover text-sm flex-col items-start'>
              <p className='text-ms sml:text-xs text-white sml:text-lightText font-light'>Hello, sign in</p>
              <p className='hidden sml:flex items-center justify-center font-bold font-ms'>Accounts & Lists <span className='w-3 h-3 ml-1'><FaCaretDown /></span></p>
            </div>
          </Link>
        }

        {/* signin */}
        <div className='headerHover text-sm hidden sml:flex flex-col items-start'>
          <p className='text-lightText'>Returns</p>
          <p className='flex items-center justify-center font-bold font-ms'>& Orders <span className='w-3 h-3 ml-1'><FaCaretDown /></span></p>
        </div>

        {/* cart  */}
        <Link to='cart'>
          <div className='headerHover pt-3 pb-1 px-1'>
            <FaCartPlus className='text-[1.1em]' />
            <p className='ml-1 relative text-[0.8em] text-lightText'>Cart <span className='p-1 bg-amazon_yellow text-[0.75em] text-amazon_black rounded-[50%] absolute h-4 -left-2 -top-[10px] flex items-center justify-center'>
              {products.length > 0 ? products.length : 0}
            </span></p>
          </div>
        </Link>
      </div>
      <HeaderBottom />

      {/*logout*/}
      {
        showConf &&
        <div className='w-full h-screen absolute top-0 left-0s z-50 flex items-center justify-center bg-gradient-to-t from-[#00000052] to-[#0000009a]'>
          <div className='p-10 flex flex-col text-center rounded-sm  gap-4 bg-gray-100'>
            <div className="headerHover">
              <img className='min-w-[90px] h-9 mx-auto' src="./img/logo2.png" alt="image" />
            </div>
            <p>Do you want to disconnect</p>
            <div className='flex justify-center gap-3'>
              <button onClick={() => setShowConf(false)} className='text-sm text-white font-semibold p-2 rounded-md bg-red-500 cursor-pointer'>No</button>
              <button onClick={logoutSubmit} className='text-sm text-white font-semibold p-2 rounded-md bg-green-500 cursor-pointer'>Yes</button>
            </div>
          </div>
        </div>
      }
    </div>
  )
}

export default Header