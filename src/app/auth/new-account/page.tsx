
import Link from "next/link";

import { IoShieldCheckmark } from "react-icons/io5";
import { RegisterForm } from "./ui/RegisterForm";

export default function RegisterPage() {

  return (
    <div className="w-full">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
          Create Account
        </h2>
        <p className="text-gray-600">Join AgentStore and discover AI solutions</p>
      </div>
      <RegisterForm/>


      {/* Sign In Link */}
      <div className="mt-8 text-center">
        <p className="text-gray-600">
          Already have an account?{" "}
          <Link 
            href="/auth/login" 
            className="text-lime-600 hover:text-lime-700 font-semibold transition-colors"
          >
            Sign in here
          </Link>
        </p>
      </div>

      {/* Security Notice */}
      <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
        <div className="flex items-start space-x-3">
          <div className="w-5 h-5 bg-gradient-to-br from-lime-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <IoShieldCheckmark className="w-3 h-3 text-white" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-800 mb-1">Secure Registration</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Your personal information is encrypted and stored securely. We never share your data with third parties.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}