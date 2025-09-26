"use client";

import { useState } from "react";
import { LuMail, LuLock, LuEye, LuEyeOff, LuUser, LuPhone } from "react-icons/lu";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { IoShieldCheckmark } from "react-icons/io5";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import clsx from "clsx";
import { loginData, registerUser } from "@/actions";



type formInputs = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;

}

export const RegisterForm = () => {

    const {register, handleSubmit,watch, formState:{errors}} = useForm<formInputs>();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const password = watch("password");

    const onSubmit: SubmitHandler<formInputs> = async(data) =>{
        setErrorMessage("");
        const {name, email, password} = data;
        const resp = await registerUser(name, email,password);

        if( !resp.ok){
            setErrorMessage(resp.message);
            return;
        }

        await loginData(email.toLowerCase(), password);
        window.location.replace('/');
    }

  return (
    <div>
      {/* Social Registration Buttons */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button className="flex items-center justify-center space-x-2 py-3 px-4 border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 group">
          <FaGoogle className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
          <span className="font-medium text-gray-700">Google</span>
        </button>
        <button className="flex items-center justify-center space-x-2 py-3 px-4 border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 group">
          <FaGithub className="w-5 h-5 text-gray-800 group-hover:scale-110 transition-transform" />
          <span className="font-medium text-gray-700">GitHub</span>
        </button>
      </div>

      {/* Divider */}
      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-gray-500">or create account with email</span>
        </div>
      </div>

      {/* Registration Form */}
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {errorMessage &&(<p className="text-red-400 mt-2">{errorMessage}</p>)}
        {/* Name Fields */}
        <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre
            </label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LuUser className="h-5 w-5 text-gray-400" />
                </div>
                <input
                type="text"
                {...register('name', {required:true})}
                className={
                    clsx(
                        "w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all duration-200 text-base",
                        {
                            'border-red-500': errors.name
                        }
                    )
                }
                placeholder="John"
                />

            </div>
                {errors.name?.type === "required" &&(<p className="text-red-400 mt-2">El nombre es obligatorio</p>)}
        </div>
     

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
              type="email"
              autoComplete="email"
              required
              {...register('email', {required: true, pattern: {value:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,message:"Correo electrónico inválido" }})}
              className={
                clsx(
                    "w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all duration-200 text-base",
                    {
                        'border-red-500': errors.email
                    }
                )
              }
              placeholder="john.doe@example.com"
            />
          </div>
            {errors.email && <p className="text-red-400 mt-2">{errors.email.message}</p>}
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
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              {...register('password', {
                required: {value:true, message:'Contraseña requerida'}, minLength:{value:6, message: 'Minimo 6 caracteres'}
                }

              )}

              className={
                clsx(
                    "w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all duration-200 text-base",
                    {
                        "border-red-500": errors.password
                    }
                )
              }
              placeholder="Create a strong password"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <LuEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
              ) : (
                <LuEye className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
              )}
            </button>
            
          </div>
          {errors.password &&<p className="text-red-400 mt-2">{errors.password.message}</p>}
          
        </div>

        {/* Confirm Password Field */}
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
            Confirm Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LuLock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"

              {...register("confirmPassword",{
                required:"Confirma tu contraseña",
                validate: (value)=> value === password || "Las constaseñas no coinciden"
              }

              )}

              className={
                clsx(
                    "w-full pl-10 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all duration-200 text-base",
                    {
                        "border-red-500": errors.confirmPassword
                    }
                )
              }
              placeholder="Confirm your password"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? (
                <LuEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
              ) : (
                <LuEye className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
              )}
            </button>
            
          </div>
          {errors.confirmPassword &&<p className="text-red-400 mt-2">{errors.confirmPassword.message}</p>}
          
          {/* Password Match Indicator */}
          {/* {formData.confirmPassword && (
            <div className="mt-2 flex items-center space-x-2">
              {passwordsMatch ? (
                <>
                  <IoCheckmarkCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600">Passwords match</span>
                </>
              ) : (
                <>
                  <div className="w-4 h-4 rounded-full bg-red-500"></div>
                  <span className="text-sm text-red-600">Passwords don't match</span>
                </>
              )}
            </div>
          )} */}
        </div>

        {/* Terms and Conditions */}
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <input
              id="acceptTerms"
              name="acceptTerms"
              type="checkbox"
              className="mt-1 h-4 w-4 text-lime-600 focus:ring-lime-500 border-gray-300 rounded transition-colors"
              required
            />
            <label htmlFor="acceptTerms" className="text-sm text-gray-700 leading-relaxed">
              I agree to the{" "}
              <Link href="/terms" className="text-lime-600 hover:text-lime-700 font-medium">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-lime-600 hover:text-lime-700 font-medium">
                Privacy Policy
              </Link>
            </label>
          </div>

          <div className="flex items-start space-x-3">
            <input
              id="receiveUpdates"
              name="receiveUpdates"
              type="checkbox"
              className="mt-1 h-4 w-4 text-lime-600 focus:ring-lime-500 border-gray-300 rounded transition-colors"
            />
            <label htmlFor="receiveUpdates" className="text-sm text-gray-700">
              I'd like to receive updates about new AI agents and features
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-lime-400 to-emerald-500 hover:from-lime-500 hover:to-emerald-600 text-white py-3 px-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-lime-400/25 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 flex items-center justify-center space-x-2"
        >
          <span>Create Account</span>
          <IoShieldCheckmark className="w-5 h-5" />
        </button>
      </form>
    </div>
  )
}
