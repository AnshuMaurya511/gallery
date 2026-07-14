import React from 'react'
import { Link } from 'react-router-dom'

const NavCenterContent = () => {
  return (
    <div className='flex flex-col lg:flex-row items-center tracking-wide px-3 font-medium text-gray-400/80 text-lg gap-7' >
      <Link className='hover:text-blue-400/80 underline' to='/'>Home</Link>
      <Link>Gallery</Link>
      <Link>Categories</Link>
      <Link>About</Link>
      <Link>Contact</Link>
    </div>
  )
}

export default NavCenterContent
