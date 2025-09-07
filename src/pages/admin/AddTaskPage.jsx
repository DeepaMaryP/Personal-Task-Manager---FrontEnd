import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux';

import { createTask, fetchTaskWithId, updateTask } from '../../api/task';
import DynamicDropdown from '../../components/DynamicDropdown';
import { getPriority, getStatus } from '../../helpers/taskHelper';

function AddTaskPage() {
    const taskId = useParams().id
    const [task, setTask] = useState({ _id: 0 });
    const navigate = useNavigate()
    const [error, SetError] = useState("");
    const user = useSelector((state) => state.auth)

    const [statusList, SetStatusList] = useState([]);
    const [priorityList, SetPriortyList] = useState([]);

    const loadPriority = async () => {
        try {
            const priorities = getPriority();
            SetPriortyList(priorities);
        } catch (err) {
            console.error("Error fetching priorities:", err)
        }
    }

    const loadStatus = async () => {
        try {
            const status = getStatus();
            SetStatusList(status);
        } catch (err) {
            console.error("Error fetching status:", err)
        }
    }

    useEffect(() => {
        const loadTask = async () => {
            try {
                const data = await fetchTaskWithId(taskId, user.token)
                setTask(data)
            } catch (err) {
                SetError("Unable to get task details")
                console.error("Error fetching task:", err)
            }
        }
        loadPriority()
        loadStatus()

        if (taskId) loadTask() // for edit task
    }, [])

    const cancelAddTask = () => {
        navigate("/admin/task")
    }

    const getSelectedStatus = (selectedItem) => {  
        task.status = selectedItem;
    }

    const getSelectedPriority = (selectedItem) => {
        task.priority = selectedItem;
    }

    const handleChange = (event) => {
        const { name, value } = event.target;
        setTask(prevValues => ({
            ...prevValues,
            [name]: value,
        }))
    }

    const [errorObject, setErrorObject] = useState({ status: "", priority: "" })

    const validateInputs = () => {
        let isValid = true;

        setErrorObject({ status: "", priority: "" })
        if (task.status == 0) {
            setErrorObject((prevValue) => ({
                ...prevValue,
                role: "Please select Status"
            }))
            isValid = false;
        }
        if (task.priority == 0) {
            setErrorObject((prevValue) => ({
                ...prevValue,
                priority: "Please select Priority"
            }))
            isValid = false;
        }

        return isValid;
    }

    const updateExistingTask = async () => {
        try {
            const data = await updateTask(task, user.token)
            if (data.success) {
                console.log("Updated Task:", data)
                navigate("/admin/task");
            } else {
                SetError(data?.message || "Failed to create task");
            }
        } catch (err) {
            SetError("Failed to update task")
            console.error("Failed to update task:", err)
        }
    }


    const createNewTask = async () => {
        try {
            const { _id, ...newTask } = task;
            const data = await createTask(newTask, user.token);

            if (data.success) {
                console.log("Created Task:", data);
                navigate("/admin/task");
            } else {
                console.log(data?.message);
                SetError(data?.message || "Failed to create task");
            }
        } catch (err) {
            SetError("Something went wrong. Please try again.");
            console.error("Failed to create task:", err);
        }
    };

    const saveTask = (event) => {
        event.preventDefault();
        if (!validateInputs()) return

        if (task._id != 0) {
            updateExistingTask();
        }
        else {
            createNewTask();
        }
    }

    return (
        <div className='m-15'>
            <div className='flex flex-col sm:flex-row justify-center sm:justify-around mb-5 items-center'>
                <h1 className='text-xl font-bold m-2 sm:m-0 '>Add Task</h1>
                <Link to='/admin/task' >
                    <span className='text-yellow-600 font-bold'>Back to Manage Tasks</span></Link>
            </div>
            <form className='border rounded p-5 m-auto w-3/4' onSubmit={saveTask}>
                <div className=''>
                    <div className='grid grid-cols-5'>
                        <label htmlFor="title" className='pr-20 text-center'>Title :</label>
                        <input type="text" id="title" value={task?.title} required name="title" className='col-span-4 border w-1/2' onChange={handleChange} placeholder='Enter Title' />
                    </div>

                    <div className="grid grid-cols-5 my-8">
                        <label htmlFor="description" className='pr-20 text-center'>Description :</label>
                        <input type="text" id="description" value={task?.description} required name="description" className='col-span-4 border w-1/2' onChange={handleChange} placeholder='Enter Description' />
                    </div>

                    <div className="grid grid-cols-5 my-8">
                        <label htmlFor="status" className='pr-20 text-center' >Status :</label>
                        <div className='col-span-4'>
                            <DynamicDropdown onData={getSelectedStatus} item={statusList} selectedItem={task?.status} id="status" name='Select Status' />
                            <div>{errorObject.status.length > 0 && <label htmlFor="status" className='text-red-500 pl-2'>{errorObject.status}</label>}</div>
                        </div>
                    </div>

                    <div className="grid grid-cols-5 my-8">
                        <label htmlFor="priority" className='pr-20 text-center' >Priority :</label>
                        <div className='col-span-4'>
                            <DynamicDropdown onData={getSelectedPriority} item={priorityList} selectedItem={task?.priority} id="priority" name='Select Priority' />
                            <div>{errorObject.priority.length > 0 && <label htmlFor="priority" className='text-red-500 pl-2'>{errorObject.priority}</label>}</div>
                        </div>
                    </div>

                    {error.length > 0 &&
                        <div>
                            <span className='text-red-400 p-5'>{error}</span>
                        </div>}

                    <div className="mt-6 flex items-center justify-center gap-x-6">
                         <button className="border border-transparent bg-white hover:border-yellow-500 hover:bg-amber-50 px-4 py-2 rounded transition" onClick={cancelAddTask}>
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-md bg-yellow-600 px-3 py-2 text-md font-semibold text-white shadow-xs hover:bg-yellow-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-600">
                            Save
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default AddTaskPage
