import React from "react";
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import usericon from "../assets/usericon.jpg"
import { BookHeart, LogOut, Notebook, Settings, UserRoundCog } from "lucide-react";
import { useAuthState } from "../contextapi/AuthState";
import { useNavigate } from "react-router-dom";


function Sidebar({ open, setOpen }) {
  const { logout,user, isLogin, fetchyourNotes} = useAuthState();
    const navigate = useNavigate()

  const logoutHandler = () => {
    logout();
    setOpen(false);
  };
  const handleClose = () => {
  setOpen(false);
  document.activeElement.blur();  // 👈 ye add karo
};

  return (
    <>
      <Drawer anchor="right" open={open} onClose={() => handleClose()}  ModalProps={{
    keepMounted: true
  }}>
        <Box sx={{ width: 300 }} role="presentation">
          <div className="h-full w-full py-12">
            <div className="flex flex-col items-center">
               <img
                className="h-25 w-25 rounded-full"
                src={usericon}
                alt="loading..."
              />
              <h1 className="my-3 text-3xl font-bold">{user.name}</h1>
              <p>{user.email}</p>
            </div>

            <ul className="my-5 leading-10">
              <li
                className="hover:bg-gray-200 px-5 cursor-pointer flex items-center gap-2 font-semibold"
                onClick={() => {setOpen(false), navigate("/yournotes"), fetchyourNotes()}}
              >
                <BookHeart size={"18px"} /> Your notes
              </li>
              <li
                className="hover:bg-gray-200 px-5 cursor-pointer flex items-center gap-2 font-semibold"
                onClick={() => {setOpen(false), navigate("/notes")}}
              >
                <Notebook size={"18px"} /> Notes
              </li>
              <li
                className="hover:bg-gray-200 px-5 cursor-pointer flex items-center gap-2 font-semibold"
                onClick={() => {setOpen(false), navigate("/profile")}}
              >
                <UserRoundCog size={"18px"} /> Profile
              </li>
              <li
                className="hover:bg-gray-200 px-5 cursor-pointer flex items-center gap-2 font-semibold"
                onClick={() => setOpen(false)}
              >
                <Settings size={"18px"} /> Setting
              </li>
            </ul>

            <div className="flex justify-center">
              <button
                className="absolute bottom-5 px-6 py-2 font-semibold rounded dark:bg-rose-600 dark:text-gray-50 flex items-center gap-2"
                onClick={logoutHandler}
              >
                <LogOut size={"20px"} /> Logout
              </button>
            </div>
          </div>
        </Box>
      </Drawer>
    </>
  );
}

export default Sidebar;
