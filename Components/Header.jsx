import {assets} from '@/Assets/assets'
import axios from 'axios';
import Image from 'next/image'
import React, { useState } from 'react'
import { toast } from 'react-toastify';

const Header = () => {

  const [email,setEmail] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!email || email.trim() === '') {
      // Do nothing when email is empty
      return;
    }
    const formData = new FormData();
    formData.append('email', email);
    const response = await axios.post('/api/email', formData);
    if (response.data.success){
      toast.success(response.data.msg);
      setEmail('');
    }
    else{
      toast.error('Error');
    }
  }

  return (
    <div className='py-5 px-5 md:px-12 lg:px-28'>
        <div className='flex justify-between items-center'>
            <Image src={assets.logo} width={18000} height={100} alt='Site Logo' className='w-[130px] sm:w-auto'/>
            <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-solid border-black shadow-[-7px_7px_0px_#000000]'>Get Started<Image src={assets.arrow} alt="arrow" width={20} height={20} /></button>
        </div>
        <div className='text-center my-8'>
            <h1 className='text-3xl sm:text-5xl font-medium'>Latest Blogs</h1>
            <p className='mt-10 max-w-[740px] mx-auto text-xs sm:text-base'>Lorem Ipsum is simply bdsbrshvsehcvsxawhvgwac hasvdgcwa  sagcdgsc  gdasgd.</p>
            <form onSubmit={onSubmitHandler} className='flex items-center max-w-[500px] scale-75 sm:scale-100 mx-auto mt-10 border border-black rounded-md overflow-hidden' action="">
                <input
                  onChange={(e)=>setEmail(e.target.value)}
                  value={email}
                  type="email"
                  placeholder="Enter your email"
                  className='flex-1 pl-4 py-3 outline-none bg-white text-black'
                />
                <button
                  type='submit'
                  disabled={!email || email.trim() === ''}
                  className='py-3 px-6 sm:px-8 bg-gray-200 text-black border-l border-black disabled:opacity-50 disabled:cursor-not-allowed'
                >
                  Subscribe
                </button>
            </form>
        </div>
    </div>
  )
}

export default Header