import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useHotelLogoutMutation } from '../redux/apis/hotelDashApi'
import { toast } from 'react-toastify'

const HotelNavbar = () => {
    const [hotellogout, { isSuccess, isError, error, isLoading }] = useHotelLogoutMutation()
    const navigate = useNavigate()


    useEffect(() => {
        if (isSuccess) {
            toast.success("Hotel Logout Success", { theme: "dark", position: "top-center" })
            navigate("/hotellogin")
        }
    }, [isSuccess])
    return <>
        <div className="navbar bg-red-400 ">
            <div className="flex-1">
                <Link className="btn btn-ghost text-xl">Hotel Dashboard</Link>
                {/* <Link to="/hotel" className="btn btn-ghost text-xl">hotel </Link> */}
                <Link to="/hotel" className="btn btn-ghost text-xl"> Products</Link>
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal px-1">
                    <li>
                        <button onClick={hotellogout} className="btn btn-primary">Logout</button>
                    </li>
                </ul>
            </div>
        </div>


    </>
}

export default HotelNavbar