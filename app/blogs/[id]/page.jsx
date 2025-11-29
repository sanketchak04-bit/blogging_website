'use client'
import React, {useEffect, useState} from 'react'
import { blog_data } from '@/Assets/assets'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import { assets } from '@/Assets/assets'
import Footer from '@/Components/Footer'
import Link from 'next/link'
import axios from 'axios'

const page = () => { 
    const params = useParams()        // client-safe hook
    const [data, setData] = useState(null)

    const fetchBlogData = async() => {
        try {
            const response = await axios.get('/api/blog', {
                params: {
                    id: params.id
                }
            });
            console.log('Blog response:', response.data);
            if (response.data.success && response.data.blog) {
                setData(response.data.blog);
            } else {
                console.error('Blog not found or error:', response.data);
            }
        } catch (error) {
            console.error('Error fetching blog:', error);
        }
    }

    useEffect(()=>{
        fetchBlogData();
    },[]);

  return (data?<>
    <div className='bg-green-200 py-5 px-5 md:px-12 lg:px-28'>
        <div className='flex justify-between items-center'>
            <Link href='/'>
                <Image src={assets.logo} width={18000} alt='' className='w-[130px] sm:w-auto'/>
            </Link>
            <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-solid border-black shadow-[-7px_7px_0px_#000000]'>Get Started<Image src={assets.arrow} alt="arrow" width={20} height={20} /></button>
        </div>
        <div className='text-center my-24'>
            <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto'>{data.title}</h1>
            <Image className='mx-auto mt-6 border border-white rounded-full' src={data.authorImg} width={100} height={100} alt=''/>
            <p className='mt-1 text-sm text-gray-600 max-w-[740px] mx-auto'>
                {(() => {
                    try {
                        const d = new Date(data.createdAt || data.date);
                        return isNaN(d.getTime()) ? 'No date' : d.toDateString();
                    } catch {
                        return 'No date';
                    }
                })()}
            </p>
        </div>
        <div className='mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10'>
            <Image className='border border-white' src={data.image} alt='' width={1280} height={720} />
            <div className='blog-content' dangerouslySetInnerHTML={{__html: data.description}}>

            </div>

            <div className='my-24'>
                <p className='text-black font font-semibold my-4'>Share this article:</p>
                <div className='flex'>
                    <Image src={assets.facebook_icon} alt='' width={50}/>
                    <Image src={assets.twitter_icon} alt='' width={50}/>
                    <Image src={assets.googleplus_icon} alt='' width={50}/>
                </div>
            </div>
        </div>
    </div>
    <Footer/>
    </>:<></>
  )
}

export default page
