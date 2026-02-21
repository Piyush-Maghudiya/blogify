import React from 'react'
import { useDispatch } from 'react-redux'
import authService from '../../appwrite/auth'
import { logout } from '../../store/authSlice'

function LogoutBtn() {
  const dispatch = useDispatch()
  const logoutHandler = () => {
    authService.logout().then(() => {
      dispatch(logout())
    })
  }
  return (
    <button
      className='px-4 py-2 rounded-full text-sm font-medium bg-red-500 text-white
        hover:bg-red-600 hover:shadow-md hover:scale-105 active:scale-95
        transition-all duration-300 ease-in-out'
      onClick={logoutHandler}
    >
      Logout
    </button>
  )
}

export default LogoutBtn