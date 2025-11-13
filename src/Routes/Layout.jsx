import React, { Suspense } from 'react'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Components/Footer'
import Loader from './Loader'

const Layout = () => {
  return (
    <div className='h-screen flex flex-col justify-between'>
        <Navbar/>
        <Suspense fallback=<Loader/>>
          <Outlet/>
        </Suspense>
        <Footer/>
    </div>
  )
}

export default Layout
