import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { IoCloseSharp } from "react-icons/io5";

const Model = ({ onClose, onSubmit }) => {


    const [teachers, setTeachers] = useState([])
    const [preview, setPreview] = useState(false)

    const [form, setForm] = useState({
        name: '',
        rollNo: '',
        image: null,
        courseName: '',
        teacherName: '',
        teacher: ''
    })



    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setForm({ ...form, 'image': files[0] });

            setPreview(URL.createObjectURL(files[0]))

        } else {
            setForm({ ...form, [name]: value })
        }
    }

    const handlSubmit = (e) => {
        e.preventDefault();
        console.log(form, 'form');

        const data = new FormData();

        data.append('name', form.name);
        data.append('rollNo', form.rollNo);


        data.append(
            'courses',
            JSON.stringify([
                { coursesName: form.courseName }
            ])
        );

        data.append('teacher', form.teacher);
        data.append('image', form.image);

        onSubmit(data);

        onClose()
    }

    const getteacher = async () => {
        // const res = await axios.get('/teachersdatafind')
        const res = await axios.get('http://localhost:3000/teachersdatafind')
        console.log(res, 'teachers')
        setTeachers(res.data.Allteachers)
    }

    useEffect(() => {
        getteacher()
    }, [])

    return (
        <>
            <div
                onClick={onClose}
                className='fixed inset-0 z-50 bg-black/50 flex justify-center items-center backdrop-blur-xs'>
                <form
                    onClick={(e) => e.stopPropagation()}
                    onSubmit={handlSubmit}
                    className="bg-white rounded-xl shadow-xl w-[700px] h-[550px] flex overflow-hidden"
                >

                    <div className="w-1/3 bg-white flex flex-col items-center  pt-12 p-4">
                        {preview ? (
                            <img
                                src={preview}
                                alt="Preview"
                                className="w-36 h-36 rounded-[10px] object-cover border"
                            />
                        ) : (
                            <div className="w-36 h-36 rounded-[10px] bg-gray-100 flex items-center justify-center text-gray-500">
                                No Image
                            </div>
                        )}
                    </div>


                    <div className="w-2/3 p-6 relative flex flex-col space-y-4">

                        <button
                            type="button"
                            onClick={onClose}
                            className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 text-2xl"
                        >
                            <IoCloseSharp />
                        </button>

                        <h1 className="text-2xl font-bold text-gray-700 mb-2">add Student</h1>

                        <div>
                            <label className='text-sm font-medium block text-gray-700 mb-1' htmlFor="name">
                                Name
                            </label>
                            <input
                                className='w-full py-2 px-4 text-gray-700 outline-0 focus:ring focus:ring-blue-600 rounded-xl shadow border border-gray-300'
                                type="text"
                                id='name'
                                name='name'
                                value={form.name}
                                onChange={handleChange}
                            />
                        </div>


                        <div>
                            <label className='text-sm font-medium block text-gray-700 mb-1' htmlFor="rollNo">
                                Roll No
                            </label>
                            <input
                                className='w-full py-2 px-4 text-gray-700 outline-0 focus:ring focus:ring-blue-600 rounded-xl shadow border border-gray-300'
                                type="number"
                                id='rollNo'
                                name='rollNo'
                                value={form.rollNo}
                                onChange={handleChange}
                            />
                        </div>


                        <div>
                            <label className='text-sm font-medium block text-gray-700 mb-1' htmlFor="courseName">
                                Courses
                            </label>
                            <select
                                className='w-full py-2 px-4 text-gray-700 outline-0 focus:ring focus:ring-blue-600 rounded-xl shadow border border-gray-300'
                                id='courseName'
                                name='courseName'
                                value={form.courseName}
                                onChange={handleChange}
                            >
                                <option value="" disabled>Select a course</option>
                                <option value="frontend">Frontend</option>
                                <option value="backend">Backend</option>
                            </select>
                        </div>


                        <div>
                            <label className='text-sm font-medium block text-gray-700 mb-1' htmlFor="teacher">
                                Teacher
                            </label>
                            <select
                                className='w-full py-2 px-4 text-gray-700 outline-0 focus:ring focus:ring-blue-600 rounded-xl shadow border border-gray-300'
                                name="teacher"
                                id="teacher"
                                value={form.teacher}
                                onChange={handleChange}
                            >
                                <option value="" disabled>Select a teacher</option>
                                {teachers?.map(teacher => (
                                    <option key={teacher._id} value={teacher._id}>
                                        {teacher.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex flex-col">
                            <label className='text-sm font-medium block text-gray-700 mb-1'>Image</label>
                            <input
                                type="file"
                                name="image"
                                onChange={handleChange}
                                className='w-full py-2 px-4 text-gray-700 outline-0 focus:ring focus:ring-blue-600 rounded-xl shadow border border-gray-300'
                            />
                        </div>


                        <div className='flex justify-end gap-2'>
                            <button
                                type="button"
                                className='py-2 px-3 bg-gray-500 hover:bg-gray-700 rounded-md text-white'
                                onClick={onClose}
                            >
                                Close
                            </button>
                            <button
                                type="submit"
                                className='py-2 px-4 bg-blue-600 hover:bg-blue-800 text-white rounded-md'
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </form>
            </div>
            {showModel && (<Model onClose={() => setShowModel(false)} onSubmit={handlSubmit} />)}
        </>

    )
}

export default Model
