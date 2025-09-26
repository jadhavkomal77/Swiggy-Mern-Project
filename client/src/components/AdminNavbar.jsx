import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAdminLogoutMutation } from '../redux/apis/adminApi'

const AdminNavbar = () => {
    const [adminlogout, { isSuccess, isError, error, isLoading }] = useAdminLogoutMutation()
    const navigate = useNavigate()
    useEffect(() => {
        if (isSuccess) {
            navigate("/login")
        }
    }, [isSuccess])
    return <>
        <div className="navbar bg-red-400 ">
            <div className="flex-1">
                <Link className="btn btn-ghost text-xl">Admin Dashboard</Link>
                <Link to="/admin" className="btn btn-ghost text-xl"> orders</Link>
                <Link to="users" className="btn btn-ghost text-xl"> users</Link>
                <Link to="hotel" className="btn btn-ghost text-xl"> Hotel</Link>
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal px-1">
                    <li>
                        <button onClick={adminlogout} className="btn btn-primary">Logout</button>
                    </li>
                </ul>
            </div>
        </div>


    </>
}

export default AdminNavbar