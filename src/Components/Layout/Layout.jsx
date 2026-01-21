import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const Layout = ({ children }) => {
  return (
    <>
      <div className='flex flex-col h-[100%] justify-between'>
        <Navbar className='h-[10%]' />
        <main className=' flex-grow h-[80%] mb-[50px]'>
        {children}
        </main>
        <Footer className='h-[10%]' />
      </div>
    </>
  )
}

export default Layout
