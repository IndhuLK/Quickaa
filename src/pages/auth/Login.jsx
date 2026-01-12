import React from "react";

import logo from "../../assets/images/logo.png";
import loginImg from "../../assets/images/loginImg.png";

const Login = () => {
  return (
    <div className=" flex items-center justify-center bg-[rgba(243,218,218,1)] px-4  gap-15 h-screen">

   

        {/* left side container */}
        <div className="flex flex-col items-center justify-center space-y-4 w-1/2  border border-pink-400 rounded-2xl p-8 text-center h-150 w-100 shadow-[0_20px_40px_rgba(236,72,153,0.35)]">


          <h1 className="text-lg font-bold text-black-800">
            Welcome to
          </h1>

          <img
            src={logo}
            alt="Logo"
            className="h-[215px] w-[267px]"
          />

          <p className="text-sm text-black-700 leading-relaxed">
            Powering seamless food delivery through <br />
            smart management and real-time <br />
            insights.
          </p>

        </div>

        {/* Right side container */}
        <div className="flex flex-col w-1/2 bg-white rounded-2xl shadow-md p-8 h-140 w-120">

          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-blue-600">
              Login to your Account
            </h3>

            <img
              src={loginImg}
              alt="image"
              className="h-[200px] w-[233px]"
            />
          </div>

          <form className="space-y-4">

            
              <p className="text-sm text-gray-600 mb-0 mt-0">Email Id</p>
              <input
                type="email"
                placeholder="Enter Your Email"
                className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-red-300"
              />
            

        
              <p className="text-sm text-gray-600 mb-1">Password</p>
              <input
                type="password"
                placeholder="Enter Your Password"
                className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-red-300"
              />
          

            <div className="text-right">
              <a
                href="/ForgetPassword"
                className="text-sm text-gray-500 hover:text-blue-500"
              >
                Forget Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-red-500 text-white py-2 rounded-full font-semibold hover:bg-red-600 transition"
            >
              Login
            </button>

            

          </form>
          <p className="text-xs text-center text-black-400 mb-0 mt-10">
              Authorized personnel only
            </p>

        </div>
      </div>
  
  );
};

export default Login;
