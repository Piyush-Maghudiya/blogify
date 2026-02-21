import { login, logout } from "./store/authSlice"
import { useState, useEffect } from "react"
import { useDispatch } from "react-redux"
import authServices from "./appwrite/auth"
import { Footer, Header } from "./components";
import { Outlet } from "react-router-dom";



function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  useEffect(() => {
    authServices.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData))
        }
        else {
          dispatch(logout());
        }
      })
      .catch(() => {
        dispatch(logout());
      })
      .finally(() => setLoading(false))
  }, [])
  return !loading ? (
    <div className="min-h-screen flex flex-col bg-gray-300">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  ) : null

}

export default App
