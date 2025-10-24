import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const BackButton = ({ destination = '/' }) => {
  return (
    <div className='flex'>
        <Link to={destination} className='bg-sky-800 text-white px-4 py-1 rounded-lg w-fit'>
            <ArrowLeft className='text-2xl' />
        </Link>
    </div>
  )
}

export default BackButton