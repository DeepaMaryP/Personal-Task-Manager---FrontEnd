import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { useSelector } from 'react-redux'
import { deleteTask, fetchAllTasks } from '../../api/task'

function ManageTaskPage() {
    const [tasks, setTasks] = useState([])
    const user = useSelector((state) => state.auth)   

    const loadTasks = async () => {
        try {
            const data = await fetchAllTasks(user.token)
            setTasks(data)
        } catch (err) {
            console.error("Error fetching tasks:", err)
        }
    }

    useEffect(() => {
        loadTasks()
    }, [])

    const doDeleteTasks = async (id) => {
        try {
            if (window.confirm("Are you sure you want to delete this task?")) {
                const data = await deleteTask(id, user.token)
                if (data.success) {
                    console.log("Succesully deleted Task details")
                    await loadTasks()
                } else {
                    console.log(data.message);
                }
            } else {
                // User cancelled
                console.log("Deletion cancelled.");
            }
        } catch (err) {
            console.error("Failed to delete task:", err)
        }
    }

    return (
        <div>
            <div className="flex flex-col gap-2 sm:flex-row justify-around items-center px-4 py-5 text-sm text-gray-700 border-b border-gray-200 gap-x-16 dark:border-gray-700">
                <h1 className='text-xl font-bold'>Manage Tasks</h1>
                <div>
                    <Link to={`/admin/addtask`}>
                        <button className="text-white block bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:ring-yellow-200 font-medium rounded-lg text-sm px-4 py-2.5 text-center dark:focus:ring-yellow-900">Add New</button>
                    </Link>
                </div>
            </div>

            <div className="relative overflow-x-auto">
                <table className="w-full my-10 text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-white text-justify uppercase bg-amber-500 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="text-center">
                               Title
                            </th>
                            <th scope="col" className="text-center">
                               Description
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Status
                            </th>
                            <th scope="col" className="py-3 px-6">
                                Priority
                            </th>
                            <th scope="col" className="py-3 px-6">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            tasks?.map(task =>
                                <tr key={task._id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <th scope="row" className="flex flex-col sm:flex-row items-center justify-center py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        <div className="ps-3">
                                            <div className="text-base font-semibold">{task.title}</div>
                                        </div>
                                    </th>
                                    <td className="text-center">
                                        {task.description}
                                    </td>
                                    <td className="px-6 py-4">
                                        {task.status}
                                    </td>
                                    <td className="px-6 py-4">
                                        {task.priority}
                                    </td>
                                    <td className="relative flex flex-col items-center sm:flex-row p-2 sm:p-4 sm:space-x-2">
                                        <Link to={`/admin/addtask/${task._id}`}>
                                            <button className="bg-blue-500 text-white px-3 py-1 mb-2 sm:mb-0 rounded-md text-xs md:text-sm">Edit</button>
                                        </Link>
                                        <button className="bg-red-500 text-white px-3 py-1 rounded-md text-xs md:text-sm" onClick={() => doDeleteTasks(task._id)}>Delete</button>
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default ManageTaskPage
