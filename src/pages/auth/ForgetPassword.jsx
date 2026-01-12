import React from 'react'

import forgetpassword from "../../assets/images/forgetpassword.png";

const ForgetPassword = () => {
  return (
  <div className="flex items-center justify-center bg-[rgba(243,218,218,1)] px-4">


        {/* Left Container */}

        <div>
            <img src={forgetpassword} alt="" className="w-80 h-80" />

            <p>Enter your registered email address to <br /> receive a password reset link.</p>
        </div>

        {/* Right Container */}

        <div className="flex flex-col w-1/2 bg-white rounded-2xl shadow-md p-8 h-140 w-120">
            <h2>
                Forget Password ?
            </h2>

            <form action="submit"> 

                <p className="text-sm text-gray-600 mb-0 mt-4">Email Id</p>
                <input 
                    type="email" 
                    placeholder="Enter your admin email" 
                    className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-red-300"
                />

                <button type="submit" className="bg-red-500 text-white rounded-lg px-4 py-2 w-full mt-4 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-300">
                    Send Reset Link
                </button>

             </form>

             <a href="./" className="text-red-blue  mt-4 block text-center">Back to Login</a>

              <p className="text-xs text-center text-black-400 mb-0 mt-10">
              Authorized personnel only
            </p>
            

        </div>
      
    </div>
  )
}

export default ForgetPassword;
