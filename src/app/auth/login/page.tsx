"use client";


import Link from "next/link";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { IoCheckmarkCircle } from "react-icons/io5";
import { LoginForm } from "./ui/LoginForm";

export default function LoginPage() {
  

  return (
    <div className="w-full">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
          Welcome Back
        </h2>
        <p className="text-gray-600">Sign in to your AgentStore account</p>
      </div>

      {/* Social Login Buttons */}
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
          <span className="px-4 bg-white text-gray-500">or continue with email</span>
        </div>
      </div>

      {/* Login Form */}
      <LoginForm/>

      {/* Sign Up Link */}
      <div className="mt-8 text-center">
        <p className="text-gray-600">
          Don't have an account?{" "}
          <Link 
            href="/auth/new-account" 
            className="text-lime-600 hover:text-lime-700 font-semibold transition-colors"
          >
            Sign up here
          </Link>
        </p>
      </div>

      {/* Security Notice */}
      <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
        <div className="flex items-start space-x-3">
          <div className="w-5 h-5 bg-gradient-to-br from-lime-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <IoCheckmarkCircle className="w-3 h-3 text-white" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-800 mb-1">Secure Login</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Your connection is encrypted and your data is protected with industry-standard security measures.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}