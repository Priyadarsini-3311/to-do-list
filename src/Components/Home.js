import React from 'react'
import { Link } from 'react-router-dom'
import '../Components/home.css'
const Home = () => {
  
  return (
       <div className='home-container'>
        <h1>Welcome to Todo List✅</h1>
        <p>Manage your income & expenses </p>
        <Link to="/todo">
        <button>Go todo list</button>
        </Link>
    </div>
  )
}

export default Home   