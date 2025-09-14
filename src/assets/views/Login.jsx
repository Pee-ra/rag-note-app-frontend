import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const [error, setError] = useState('')
    const navigation = useNavigate()

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
            
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await axios.post('http://localhost:3000/users', formData)
            navigation('/login')
        } catch (error) {
            setError(error.response.data.message)
        }
    }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-200 to-cyan-200 p-4 ">
        <div>
            <div className="w-full max-w-sm bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 rounded-xl shadow-lg p-6">
                <h1 className='font-bold text-3xl mb-8'>Login to Your Account</h1>

                <form action="" onSubmit={handleSubmit} className='flex flex-col gap-5 '>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="email" >Email Address</label>
                        <input value={formData.email} onChange={handleChange} name='email' type="text" className='rounded-md border-2 border-[#00829a]' />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <label htmlFor="password">Password</label>
                        <input value ={formData.password} onChange={handleChange} name='password' type="password" className='rounded-md border-2 border-[#00829a]' />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <button type='submit' className='rounded-md p-2 bg-[#0d5a64] text-white'>Login</button>
                    </div>

                    <div className='flex justify-center'>
                        <p>Don't have an account? <a href="#" className='text-[#00829a]'>Sign up</a></p>
                    </div>
                
                </form>        
            </div>
        </div>
    </div>
  )
}

export default Login