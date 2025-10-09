import React from 'react'
import Shoes from './Shoes'
import "./Page.css"
import Banner from './Banner'
import Joining from './Joining'
import Brands from './Brands'
import Footer from './Footer'
const Page = () => {
  return (
    <div className='main'>
        <Shoes/>
        <Banner/>
        <Joining/>
        <Brands/>
        <Footer/>
    </div>
  )
}

export default Page
