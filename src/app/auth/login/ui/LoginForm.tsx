"use client";

import Link from "next/link";
import { LuMail, LuLock, LuEye, LuEyeOff } from "react-icons/lu";
import { IoCheckmarkCircle } from "react-icons/io5";
import { useActionState, useEffect, useState } from "react";
import { login } from "@/actions";
import clsx from "clsx";





export const LoginForm = () => {

//const router = useRouter();
const [errorMessage, formAction, isPending,] = useActionState(
    login,
    undefined
  );
  useEffect(()=>{
    if(errorMessage === 'Success'){
        //router.replace('/');
        //router.refresh();
        window.location.replace('/');
    }

  },[errorMessage])


  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
        {/* Login Form */}
        <form action={formAction} className="space-y-6">
            
            {/* Email Field */}
            <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
            </label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LuMail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                id="email"
                name="email"
                type="email"
                disabled={isPending}
                autoComplete="email"

                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all duration-200 text-base"
                placeholder="john.doe@example.com"
                />
            </div>
            </div>

            {/* Password Field */}
            <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
            </label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LuLock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    id="password"
                    name="password"
                    disabled={isPending}
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all duration-200 text-base"
                    placeholder="Enter your password"
                />
                  <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                        {showPassword ? <LuEye/> : <LuEyeOff/>}
                    </button>
            </div>

            {
                errorMessage ==="Success" ?(
                    <>
                    <div className="mt-2">
                        <span className="text-green-400 font-bold">{errorMessage}</span>
                    </div>
                    </>
                ):(
                    <>
                        <div className="mt-2">
                            <span className="text-red-400 font-bold">{errorMessage}</span>
                        </div>
                    </>
                )
            }
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
            <div className="flex items-center">
                <input
                    id="rememberMe"
                    name="rememberMe"
                    type="checkbox"
                    className="h-4 w-4 text-lime-600 focus:ring-lime-500 border-gray-300 rounded transition-colors"
                />
                <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
                Remember me
                </label>
            </div>
            <Link 
                href="/auth/forgot-password" 
                className="text-sm text-lime-600 hover:text-lime-700 font-medium transition-colors"
            >
                Forgot password?
            </Link>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isPending}
                className={
                    clsx({
                        "w-full bg-gradient-to-r from-lime-400 to-emerald-500 hover:from-lime-500 hover:to-emerald-600 text-white py-3 px-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-lime-400/25 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 flex items-center justify-center space-x-2": !isPending,
                        "w-full bg-gray-300  text-black py-3 px-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-lime-400/25 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 flex items-center justify-center space-x-2": isPending
                    })
                }
            >
                <span>Sign In</span>
                <IoCheckmarkCircle className="w-5 h-5" />
            </button>
        </form>
    </div>

  )
}

