import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Register() {

    const [formData, setFormData] = useState({
        username: '',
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
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-cyan-50 via-white to-indigo-50 p-6">
    <div className="w-full max-w-md">
      <div className="relative rounded-2xl border border-slate-200 bg-white/90 shadow-xl backdrop-blur">
        {/* แต่งแสงฟุ้ง ๆ */}
        <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-indigo-200/60 blur-3xl -z-10" />
        <div className="p-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Register</h1>
          <p className="mt-1 text-sm text-slate-500">สร้างบัญชีใหม่ของคุณ</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="space-y-2">
              <label htmlFor="username" className="block text-sm font-medium text-slate-700">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                onChange={handleChange}
                value={formData.username}
                className="block w-full rounded-lg border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm
                           outline-none ring-1 ring-slate-200
                           focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="yourname"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                onChange={handleChange}
                value={formData.email}
                className="block w-full rounded-lg border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm
                           outline-none ring-1 ring-slate-200
                           focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                onChange={handleChange}
                value={formData.password}
                className="block w-full rounded-lg border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm
                           outline-none ring-1 ring-slate-200
                           focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="********"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5
                         text-sm font-semibold text-white shadow-sm transition
                         hover:bg-indigo-700 active:scale-[0.99]
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
);

}

export default Register