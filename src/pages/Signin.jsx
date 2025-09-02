
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import React, { useState } from 'react'
import { FaCaretRight } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'

function Signin() {
  const navigate = useNavigate();

  const initial = {
    email: "",
    password: ""
  };

  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" }); 
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.email) newErrors.email = "! Enter your email";
    else if (!email_pattern.test(form.email)) newErrors.email = "! Enter a valid email";
    if (!form.password) newErrors.password = "! Enter your password";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );
      console.log("Connecté :", userCredential.user);
      setForm(initial);
      navigate('/');
  } catch (error) {
    console.error("login error:", error);
    setErrors({ general: "Erreur serveur ou connexion échouée" });
  } finally {
    setLoading(false);
  }
};

  return (
    <div className='w-full'>
      <div className='w-full py-10 px-2 flex justify-center'>
        <form className='w-[350px] mx-auto flex items-center flex-col'>
          <img className='w-32' src="./img/logo2.png" alt="image" />
          <div className='w-full border border-zinc-200 p-4'>
            <h2 className='text-3xl font-medium mb-4'>Sign in</h2>
            {errors.general && <p className='errorText'>{errors.general}</p>}
            <div className='flex flex-col gap-3'>
              {/* Email */}
              <div className='flex flex-col gap-2'>
                <p className='text-sm font-medium'>Email or mobile phone number</p>
                <input
                  name='email'
                  onChange={handleInputChange}
                  className='inputField'
                  type="email"
                />
                {errors.email && <p className='errorText'>{errors.email}</p>}
              </div>

              {/* Password */}
              <div className='flex flex-col gap-2'>
                <p className='text-sm font-medium'>Password</p>
                <input
                  name='password'
                  onChange={handleInputChange}
                  className='inputField'
                  type="password"
                />
                {errors.password && <p className='errorText'>{errors.password}</p>}
              </div>

              <button onClick={handleLogin} className='btn-primary'  disabled={loading}>
                Continue
              </button>
              {loading && (
                <div className="w-full text-center mt-2">
                  <p className="text-sm font-medium text-[#b47c00]">Loading...</p>
                </div>
              )}
            </div>
            <p className='text-xs text-black tracking-wide leading-4 mt-4'>
              By continuing, you agree to Amazon's <span className='text-blue-600 cursor-pointer'>
                conditions of Use{" "}</span>and <span className='text-blue-600 cursor-pointer'>Privace Notice.</span>
            </p>
            <p className='flex items-center gap-2 text-xs text-black mt-4 cursor-pointer group'>
              <FaCaretRight /> <span className='text-blue-600 group-hover:underline underline-offset-1 group-hover:text-amazon_red'>Need help?</span>
            </p>
          </div>
          <div className='w-full text-xs text-gray-600 mt-4 flex items-center'>
            <span className='w-1/3 h-[1px] bg-zinc-400 inline-flex'></span>
            <span className='w-1/3 text-center'>New to Amazon?</span>
            <span className='w-1/3 h-[1px] bg-zinc-400 inline-flex'></span>
          </div>
          <Link className='w-full font-normal text-sm text-center bg-gradient-to-t to-slate-100 from-slate-200 hover:bg-gradient-to-b border-[1px] border-zinc-400 active:border-yellow-800 active:shadow-amazonInput duration-200 py-1.5 rounded-sm mt-4' to="/registration"><button>Create your Amazon Account</button></Link>
        </form>
      </div>
      <div className='w-full bg-gradient-to-t to-zinc-200 via-white from-white h-20 py-16 flex flex-col items-center justify-center gap-6'>
        <div className='flex items-center gap-6'>
          <p className='text-xs text-blue-600 hover:text-orange-600 hover:underline underline-offset-2 cursor-pointer duration-200'>Conditions of Use</p>
          <p className='text-xs text-blue-600 hover:text-orange-600 hover:underline underline-offset-2 cursor-pointer duration-200'>Privacy Notice</p>
          <p className='text-xs text-blue-600 hover:text-orange-600 hover:underline underline-offset-2 cursor-pointer duration-200'>Privacy Notice</p>
        </div>
        <p className='text-xs text-gray-600'>© 1996-2025, ReactBd.com, Inc. or its affiliates</p>
      </div>
    </div>
  )
}

export default Signin