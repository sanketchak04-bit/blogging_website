import React from 'react'

const SubsTableItem = ({email, mongoId, date, deleteEmail}) => {
    let displayDate = 'No date';
    if (date) {
        const parsed = new Date(date);
        if (!isNaN(parsed.getTime())) {
            displayDate = parsed.toDateString();
        }
    }
  return (
    <tr className='bg-white border-b text-left'>
        <th scope='row' className='px-6 py-4 font-medium text-gray-900 whitespace-nowrap'>
            {email?email:"No Email"}
        </th>
        <td className='px-6 py-4 hidden sm:block'>{displayDate}</td>
        <td className='px-6 py-4 cursor-pointer' onClick={()=>deleteEmail(mongoId)}>x</td>
    </tr>
  )
}

export default SubsTableItem