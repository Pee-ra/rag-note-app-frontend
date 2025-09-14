import React from 'react'

const NewNote = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

        <div className="relative w-full max-w-sm bg-white rounded-xl shadow-lg p-8 py-12">
            <h1 className='font-bold text-3xl mb-8'>Create a New Note</h1>
            <i className="ri-close-line absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-600"></i>

            <form action="" className='flex flex-col gap-5'>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="#">Title</label>
                    <input type="text" className='p-1 rounded-md border-2' />
                </div>

                <div className='flex flex-col gap-2'>
                    <label htmlFor="#">Content</label>
                    <input type="text" className='p-1 py-12 rounded-md border-2' />
                </div>

                <div className='flex flex-col gap-2'>
                    <label htmlFor="#" className='font-bold'>Tags</label>
                    <input placeholder='Enter tags separated by commas' type="text" className='p-1 rounded-md border-2' />
                </div>

                <div className='flex flex-col gap-2'>
                    <p className='font-bold'>Pin this note</p>
                </div>

                <div className='flex flex-col gap-2'>
                    <button className='rounded-md p-2 bg-[#0d5a64] text-white'>Create Note</button>
                </div>
            
            </form>        
        </div>
    </div>
  )
}

export default NewNote