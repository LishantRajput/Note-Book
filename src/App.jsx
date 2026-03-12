import { useEffect, useState } from 'react'
import './App.css'
import Home from './page/Home'
import About from './page/About'
import Contact from './page/Contact'
import CreateNotes from './page/CreateNotes'
import ErrorPage from './page/ErrorPage'
import Login from './page/Login'
import Notes from './page/Notes'
import Signup from './page/Signup'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import { Route, Routes } from 'react-router-dom'
import Profile from './page/Profile'
import { useAuthState } from './contextapi/AuthState'

function App() {
  
  const {profiledata, fetcPublicNotes} = useAuthState()
  useEffect(()=>{profiledata(), fetcPublicNotes()},[])

  

 

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/createnote' element={<CreateNotes />} />
        <Route path='*' element={<ErrorPage />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/notes' element={<Notes  category="public" />} />
        <Route path='/yournotes' element={<Notes  category="private" />} />

        <Route path='/profile' element={<Profile />} />
      </Routes>
      <Footer />
    </>
  )

}


export default App
