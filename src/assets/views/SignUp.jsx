import React from 'react'

const SignUp = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-6">
            <h1 className='font-bold text-3xl mb-8 flex justify-center'>Create Your Account</h1>

            <form action="" className='flex flex-col gap-5'>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="">Full Name</label>
                    <input type="text" className='rounded-md border-2' />
                </div>

                <div className='flex flex-col gap-2'>
                    <label htmlFor="">Email Address</label>
                    <input type="text" className='rounded-md border-2' />
                </div>

                <div className='flex flex-col gap-2'>
                    <label htmlFor="">Password</label>
                    <input type="password" className='rounded-md border-2' />
                </div>

                <div className='flex flex-col gap-2'>
                    <label htmlFor="">Confirm Password</label>
                    <input type="password" className='rounded-md border-2' />
                </div>

                <div className='flex flex-col gap-2'>
                    <button className='p-2 rounded-md bg-[#0d5a64] text-white'>Sign In</button>
                </div>

                <div className='flex justify-center'>
                    <p>Already have an account? <a href="#" className='text-[#00829a]'>Log In</a></p>
                </div>
            
            </form>        
        </div>
    </div>
  )
}

export default SignUp