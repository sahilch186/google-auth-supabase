import React from 'react'
import supabase from '../supabase'
import { useDispatch, useSelector } from 'react-redux'
import { logoutUser } from '../features/auth/authThunk';

const Home = () => {
    const dispatch = useDispatch();
    const {user} = useSelector(state => state.auth);
    
  return (
    <div className='h-screen bg-gray-100 flex flex-col justify-center items-center'>
        <h1 className="text-2xl text-center mb-4">Welcome {user?.user_metadata?.full_name}</h1>
        <button type='button' className='gap-2 inline-flex justify-center rounded-full text-sm/6 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 bg-gray-950 text-white hover:bg-gray-800 focus-visible:outline-gray-950 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white dark:hover:bg-gray-200 dark:focus-visible:outline-white dark:focus-visible:outline-white px-4 py-2' onClick={() => dispatch(logoutUser())}>Logout</button>
    </div>
  )
}

export default Home