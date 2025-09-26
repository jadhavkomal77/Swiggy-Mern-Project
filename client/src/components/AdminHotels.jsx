

import React from 'react'
import { useGetAllHotelsQuery } from '../redux/apis/adminApi'

const AdminHotels = () => {
    const { data, isLoading, isError, error } = useGetAllHotelsQuery()
    console.log(data);


    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold text-center mb-6">Admin Dashboard - Hotel </h1>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="py-2 px-4 border-b border-gray-200">Name</th>
                            <th className="py-2 px-4 border-b border-gray-200">Desc</th>
                            <th className="py-2 px-4 border-b border-gray-200">Location</th>

                        </tr>
                    </thead>
                    <tbody>
                        {
                            data && data.map(item => (
                                <tr className='text-center' key={item._id}>
                                    <td>{item.name}</td>
                                    <td>{item.desc}</td>
                                    <td>{item.location}</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default AdminHotels

