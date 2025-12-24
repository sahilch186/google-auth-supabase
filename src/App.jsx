import { useEffect, useState } from 'react'
import './App.css'
import supabase from './supabase';
import Home from './components/Home';
import Login from './components/Login';
import { useDispatch, useSelector } from 'react-redux';
import { syncUser } from './features/auth/authSlice';

function App() {

  const dispatch = useDispatch();
  const {user} = useSelector(state => state.auth);

  useEffect(() => {
    // 1. Check current session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      // setUser(session?.user ?? null)
      dispatch(syncUser(session?.user ?? null));
    })

    // 2. Listen for auth changes (login, logout, etc.)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      // setUser(session?.user ?? null)
      dispatch(syncUser(session?.user ?? null));
    })

    return () => subscription.unsubscribe()
  }, [])

  console.log(user)

  return user ? <Home /> : <Login />

}

export default App
