import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../config/firebase";
import React, { useState } from 'react';
import { FaCaretRight } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

function Registration() {
    const navigate = useNavigate();

    const initial = {
        name: "",
        email: "",
        password: "",
        cpassword: ""
    };

    const [form, setForm] = useState(initial);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
        setErrors({ ...errors, [name]: "" }); // Reset individual field error
    };

    const validateForm = () => {
        const newErrors = {};

        if (!form.name) newErrors.name = "! Enter your name";
        if (!form.email) {
            newErrors.email = "! Enter your email";
        } else if (!email_pattern.test(form.email)) {
            newErrors.email = "! Enter a valid email";
        }

        if (!form.password) {
            newErrors.password = "! Enter your password";
        } else if (form.password.length < 6) {
            newErrors.password = "! Password must be at least 6 characters";
        }

        if (!form.cpassword) {
            newErrors.cpassword = "! Enter your confirm password";
        } else if (form.password !== form.cpassword) {
            newErrors.cpassword = "! Passwords do not match";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;
        setLoading(true); // Démarre le loading
        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                form.email,
                form.password
            );

            // Ajoute le nom à l'utilisateur
            await updateProfile(userCredential.user, { displayName: form.name });
            setForm(initial);
            navigate('/');
        } catch (err) {
            console.error(err);
            setErrors({ general: "Erreur serveur ou connexion échouée" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='w-full'>
            <div className='w-full py-10 px-2 flex justify-center'>
                <form className='w-[350px] mx-auto flex items-center flex-col' onSubmit={handleRegister}>
                    <img className='w-32' src="./img/logo2.png" alt="image" />
                    <div className='w-full border border-zinc-200 p-4'>
                        <h2 className='text-3xl font-medium mb-4'>Create Account</h2>
                        {errors.general && <p className='errorText'>{errors.general}</p>}
                        <div className='flex flex-col gap-3'>

                            {/* Name */}
                            <div className='flex flex-col gap-2'>
                                <p className='text-sm font-medium'>Your name</p>
                                <input
                                    name='name'
                                    onChange={handleInputChange}
                                    className='inputField'
                                    type="text"
                                />
                                {errors.name && <p className='errorText'>{errors.name}</p>}
                            </div>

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

                            {/* Confirm Password */}
                            <div className='flex flex-col gap-2'>
                                <p className='text-sm font-medium'>Re-enter password</p>
                                <input
                                    name='cpassword'
                                    onChange={handleInputChange}
                                    className='inputField'
                                    type="password"
                                />
                                {errors.cpassword && <p className='errorText'>{errors.cpassword}</p>}
                            </div>

                            <p className='text-xs text-gray-600'>Passwords must be at least 6 characters.</p>
                            <button type="submit" className='btn-primary' disabled={loading}>
                                Continue
                            </button>
                            {loading && (
                                <div className="w-full text-center mt-2">
                                    <p className="text-sm font-medium text-[#b47c00]">Loading...</p>
                                </div>
                            )}
                        </div>

                        <p className='text-xs text-black tracking-wide leading-4 mt-4'>
                            By creating an account, you agree to Amazon's{" "}
                            <span className='text-blue-600 cursor-pointer'>conditions of Use </span>
                            and <span className='text-blue-600 cursor-pointer'>Privacy Notice.</span>
                        </p>

                        <div className='w-full mt-3'>
                            <Link to="/signin">
                                <p className='text-xs text-black flex items-center gap-1'>
                                    Already have an account?
                                    <span className='text-blue-600 hover:text-amazon_red flex items-center gap-1'>
                                        <span>Sign in</span><FaCaretRight />
                                    </span>
                                </p>
                            </Link>
                            <Link>
                                <p className='text-xs text-black flex items-center gap-1'>
                                    Buying for work?
                                    <span className='text-blue-600 hover:text-amazon_red flex items-center gap-1'>
                                        <span>Create a free business account</span><FaCaretRight />
                                    </span>
                                </p>
                            </Link>
                        </div>
                    </div>
                </form>
            </div>

            <div className='w-full bg-gradient-to-t to-zinc-200 via-white from-white h-20 py-10 flex flex-col items-center justify-center gap-6'>
                <div className='flex items-center gap-6'>
                    <p className='footer-link'>Conditions of Use</p>
                    <p className='footer-link'>Privacy Notice</p>
                    <p className='footer-link'>Help</p>
                </div>
                <p className='text-xs text-gray-600'>© 1996-2025, ReactBd.com, Inc. or its affiliates</p>
            </div>
        </div>
    );
}

export default Registration;
