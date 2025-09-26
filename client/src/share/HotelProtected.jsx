import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const HotelProtected = ({ compo }) => {
    const { user } = useSelector(state => state.auth)
    return user ? compo : <Navigate to='/hotellogin' />
}

export default HotelProtected