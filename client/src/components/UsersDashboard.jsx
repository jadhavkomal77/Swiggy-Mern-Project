

import React from 'react'
import { useActivateUserMutation, useDeActivateUserMutation, useGetAllUsersQuery } from '../redux/apis/adminApi'

const UsersDashboard = () => {
    const { data, isLoading, isError, error } = useGetAllUsersQuery()
    const [deactivate, { isSuccess }] = useDeActivateUserMutation()
    const [activate] = useActivateUserMutation()

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard - User</h1>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="py-2 px-4 border-b border-gray-200">Name</th>
                            <th className="py-2 px-4 border-b border-gray-200">Email</th>
                            <th className="py-2 px-4 border-b border-gray-200">Email</th>
                            <th className="py-2 px-4 border-b border-gray-200">Action</th>

                        </tr>
                    </thead>
                    <tbody>
                        {
                            data && data.map(item => (
                                <tr className='text-center' key={item._id}>
                                    <td>{item.name}</td>
                                    <td>{item.email}</td>
                                    <td>{item.isactive ? "true" : "false"}</td>
                                    <td>{item.isactive
                                        ? <button onClick={e => deactivate(item)} className="btn btn-primary">Deactivate</button>
                                        : <button onClick={e => activate(item)} className="btn btn-primary">Activate</button>}</td>
                                    <td>


                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default UsersDashboard

