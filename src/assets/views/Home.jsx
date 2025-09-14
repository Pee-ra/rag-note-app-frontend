import React, { useState, useEffect } from 'react'
import { RainbowButton } from "@/components/magicui/rainbow-button";
import axios from 'axios';
import CardNote from "@/components/CardNote";
import { Link } from 'react-router-dom';
import Lottie from 'lottie-react';
import cat from '/public/animation/cat.json'
import loadcat from '/public/animation/loadcat.json'
import bird from '/public/animation/bird.json'





const Home = () => {
    

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100 '>
        <div className='w-full max-w-5xl bg-white p-6 rounded-lg shadow relative'>
            
            <div className='flex '>
            <Lottie animationData={cat} className='absolute bottom-115 left-10' style={{ width: 300, height: 300 }} />
            <Lottie animationData={loadcat} className='absolute bottom-93 right-0 ' style={{ width: 300, height: 300 }} />
            <Lottie animationData={bird} className='absolute bottom-35 right-0 ' style={{ width: 300, height: 300 }} />
            <h1 className='font-bold text-3xl mt-4 flex justify-center'>Welcome, maggle!</h1>
            </div>
            <div>
                <form action="" className='flex flex-col '>
                    <input type="text" placeholder='Search Your Note Here maggle' className='rounded-md border-2 my-4 p-2' />
                </form>
                <RainbowButton>Search</RainbowButton>
            </div>

            <div className='my-4'>
                <Link to="/newnote"><RainbowButton variant="default">Create Note</RainbowButton></Link>
            </div>

            
                <CardNote />
            
        </div> 

        
    </div>
  )
}

export default Home