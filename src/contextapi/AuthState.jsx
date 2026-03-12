import React, { createContext, useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { BASEURLS } from '../BASEURLS';
export const authstate = createContext(null);
function AuthState({ children }) {
  const [isLogin, setIsLogin] = useState( localStorage.getItem("token"))
  
  const [loader, setLoader] = useState(false)
  const [user, setUser] = useState("")
  const [open, setOpen] = useState(false);
  const [notesCreate, setnotesCreate] = useState({ title: "", description: "", tag: "", image: "", isPrivate:true })

  const [notes, setNotes] = useState([])

  const fetcPublicNotes = async ()=>{
    try {
      const res = await fetch(`${BASEURLS}/note/public`)
      const getNotes = await res.json()
      if(getNotes.success){
      setNotes(getNotes.notes)
    }
    } catch (error) {
      console.log(error)
    }
  }
    const fetchyourNotes = async ()=>{
    try {
      const res = await fetch(`${BASEURLS}/note/yournote`, {
        method: "GET",
        headers: {
          "token": localStorage.getItem("token"),
        }
    })
      const getNotes = await res.json()
      if(getNotes.success){
      setNotes(getNotes.notes)
    }
    } catch (error) {
      console.log(error)
    }
  }
  const navigate = useNavigate()
  const logout = () => {
    setIsLogin(false)
    localStorage.removeItem("token");
    navigate("/login")
  }

  const writeNote = async (e) => {
    if (!isLogin) {
      return navigate("\login")
    }
    navigate("/createnote")
    e.preventDefault();
    try {
      const res = await fetch(`${BASEURLS}/note/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "token": localStorage.getItem("token")
        },
        body: JSON.stringify(notesCreate),
      })
      const data = await res.json()
      if (data.success) {
        setnotesCreate({ title: "", description: "", tag: "", image: "", isPrivate:true});
        toast.success(`Note Added`, {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
      } else {
        toast.error(data.message, {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
      }


    } catch (error) {

      console.log(error),
        toast.error("Something Wrong", {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        })


    }

  }

  const profiledata = async ()=>{
   try {
     const res = await fetch(`${BASEURLS}/auth/profile`,{
      method:"GET",
      headers:{
        "token": localStorage.getItem("token")
      }
    })
    const userData = await res.json()
    if(userData.success){
      setUser(userData.user)
    }
   } catch (error) {
    console.log(error)
   }
  }

  return (
    <authstate.Provider value={{
      notes,
      profiledata,
      fetcPublicNotes,
      fetchyourNotes,
      notesCreate,
      setnotesCreate,
      writeNote,
      isLogin,
      setIsLogin,
      loader,
      setLoader,
      logout,
      user,
      setUser,
      open,
      setOpen
    }}>
      {children}
    </authstate.Provider>
  )
}

export default AuthState
export const useAuthState = () => useContext(authstate)