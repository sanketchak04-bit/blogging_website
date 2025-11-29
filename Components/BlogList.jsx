import { blog_data } from '@/Assets/assets'
import React, {useEffect, useState} from 'react'
import BlogItem from './BlogItem'
import axios from 'axios'

const BlogList = () => {

    const [menu,setMenu] = useState("All");
    const [blogs, setBlogs] = useState([]);

    const fetchBlogs = async () => {
        try {
            const response = await axios.get('/api/blog');
            const blogsData = response.data?.blogs || response.data?.data?.blogs || [];
            setBlogs(blogsData);
            console.log('Blogs loaded:', blogsData.length);
        } catch (error) {
            console.error('Failed to load blogs:', error);
            setBlogs([]);
        }
    }

    useEffect(() => {
        fetchBlogs();
    }, [])

  return (
        <div>
        <div className='flex justify-center gap-6 my-10'>
            <button onClick={()=>setMenu('All')} className={menu==="All"?'bg-black text-white py-1 px-4 rounded-sm':''}>All</button>
            <button onClick={()=>setMenu('Technology')}className={menu==="Technology"?'bg-black text-white py-1 px-4 rounded-sm':''}>Technology</button>
            <button onClick={()=>setMenu('Startup')}className={menu==="Startup"?'bg-black text-white py-1 px-4 rounded-sm':''}>Startup</button>
            <button onClick={()=>setMenu('Lifestyle')}className={menu==="Lifestyle"?'bg-black text-white py-1 px-4 rounded-sm':''}>Lifestyle</button>
        </div>
                {blogs.length === 0 ? (
                    <div className='flex items-center justify-center h-[40vh] text-gray-500'>
                        No blogs yet.
                    </div>
                ) : (
                    <div className='flex flex-wrap justify-around gap-1 gap-y-10 mb-16 xl:mx-24'>
                        {blogs.filter((item)=> menu==="All"?true:item.category===menu).map((item,index) =>{
                                return <BlogItem
                                    key={index}
                                    id={item._id}
                                    image={item.image}
                                    title={item.title}
                                    description={item.description}
                                    category={item.category}
                                    date={item.createdAt || item.date}
                                />
                        })}
                    </div>
                )}
    </div>
  )
}

export default BlogList