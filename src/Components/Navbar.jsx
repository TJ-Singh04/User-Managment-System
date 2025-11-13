import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='h-20 w-screen flex justify-between items-center px-10 bg-amber-300'>
      <section className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center">
        <h1 className='font-bold text-2xl sm:text-3xl text-center sm:text-left mb-2 sm:mb-0 max-sm: text-lg'>User Managment System</h1>
      </section>
      <section className='flex justify-end'>
        <ul className='flex justify-evenly'>
          <Link to={"/create"}>
            <li className='max-sm: text-xs md:font-semibold px-4 py-2 border-inherit rounded bg-blue-500 text-white cursor-pointer'>Add User</li>
          </Link>
        </ul>
      </section>
    </div>
  )
}

export default Navbar
