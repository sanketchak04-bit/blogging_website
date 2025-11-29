import React from 'react'
import Image from 'next/image'
import {assets} from '@/Assets/assets'

const Footer = () => {
  return (
    <div className='flex justify-around flex-colgap-2 sm:gap-0 sm:flex-row bg-black py-5 items-center'>
        <Image src={assets.logo_light} width={120} height={100} alt=''/>
        <p className='text-sm text-white'>All rights reserved. Copyright @blogger</p>
        <div className='flex'>
            <Image src={assets.facebook_icon} alt='' width={40}/>
            <Image src={assets.twitter_icon} alt='' width={40}/>
            <Image src={assets.googleplus_icon} alt='' width={40}/>
        </div>
    </div>
  )
}

export default Footer
