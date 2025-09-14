import React from 'react'
import {AnimatedThemeToggler} from './magicui/animated-theme-toggler'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div>
            <nav className="w-full flex items-center px-6 py-3 bg-white shadow">
                <div className="flex items-center gap-2">
                    <i class="ri-notion-line text-4xl"></i>
                </div>

                <div className='ml-auto'>
                    <ul className='ml-auto flex items-center gap-6'>
                        <li><Link to="/user">User</Link></li>
                        <li><Link to='/login'>Login</Link></li>
                        {/* <li><Link to='/signup'>Sign Up</Link></li> */}
                        <li><Link to='/'>Dashboard</Link></li>
                        <li><Link to='/profile'>Profile</Link></li>
                        <li className='text-red-500 font-bold'>Logout</li>
                        <li><AnimatedThemeToggler /></li>
                    </ul>
                </div>
            </nav>


        </div>
    )
}

export default Navbar