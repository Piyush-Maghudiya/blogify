import React, { useState } from 'react'
import { Button, Input, Logo } from "../index"
import { login as authLogin } from "../../store/authSlice"
import { useDispatch } from 'react-redux'
import { useForm } from "react-hook-form"
import authServices from '../../appwrite/auth'
import { Link, useNavigate } from 'react-router-dom'
function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit } = useForm()
  const Login = async (data) => {
    setLoading(true)
    try {
      setError("")
      const session = await authServices.login(data.email, data.password)
      if (session) {
        if (session) {
          const userData = await authServices.getCurrentUser()
          if (userData) dispatch(authLogin(userData));
          navigate("/")
        }
      }

    }

    catch (error) {
      setError(error.message)
    }
    finally {
      setLoading(false)
    }
  }
  return (
    <div className='flex items-center justify-center w-full'>
      <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-[100px]">
            <Logo width="100%" />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">Sign in to your account</h2>
        <p className="mt-2 text-center text-base text-black/60">
          Don&apos;t have any account?&nbsp;
          <Link
            to="/signup"
            className="font-medium text-primary transition-all duration-200 hover:underline"
          >
            Sign Up
          </Link>
        </p>
        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
        <form onSubmit={handleSubmit(Login)} className='mt-8'>
          <div className='space-y-5'>
            <Input
              label="Email: "
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: true,
                validate: {
                  matchpatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/
                    .test(value) || "Email Adress must be validate "
                }
              })}
            />
          </div>
          <div className='space-y-5'>
            <Input
              label="Password: "
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: true,
              })}
            />
            {/* <Button type="submit" className="w-full">
              Sign In
            </Button> */}
            <button type='submit' disabled={loading} className="w-full px-4 py-2 rounded-lg text-white bg-blue-400 disabled:opacity-50">{loading ? "Signing in..." : "Sign in"}</button>
          </div>
        </form>
      </div>
    </div >
  )

}
export default Login