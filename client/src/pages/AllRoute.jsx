import React from 'react'
import Navbar from './Navbar'
import Home from './Home'
import Footer from './Footer'
import Test from './Test'
import Dashboard from './Dashboard'
import Hotels from './Hotels'


const AllRoute = () => {
    return <>
        <Navbar />
        <Home />
        <Dashboard />
        <Hotels />
        <Test />
        <Footer />

    </>
}

export default AllRoute
