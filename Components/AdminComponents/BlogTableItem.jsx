import React from 'react'
import Image from 'next/image'
import {assets} from '@/Assets/assets'

const BlogTableItem = ({authorImg, title, author, date, deleteBlog, mongoId}) => {
    let displayDate = 'No date';
    if (date) {
        const parsed = new Date(date);
        if (!isNaN(parsed.getTime())) {
            displayDate = parsed.toDateString();
        }
    }
  return (
    <tr className='bg-white border-b'>
        <th scope='row' className='items-center gap-3 hidden sm:flex px-6 py-4 font-medium text-gray-900 whitespace-nowrap'>
            <Image src={authorImg?authorImg:assets.profile_icon} alt="Author Image" width={60} height={60} />
            <p>{author?author:"no author"}</p>
        </th>
        <td className='px-6 py-4'>
            {title?title:"no title"}
        </td>
        <td className='px-6 py-4'>
            {displayDate}
        </td>
        <td onClick={() => deleteBlog(mongoId)} className='px-6 py-4 cursor-pointer'>
            x
        </td>
    </tr>
  )
}

export default BlogTableItem