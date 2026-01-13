import React from "react";
import { useState } from "react";

import logo from "../../assets/images/logo.png";
import loginImg from "../../assets/images/loginImg.png";
import { Link } from "react-router-dom";
import ForgetPassword from "./ForgetPassword";
import { Mail,Lock,Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className=" flex items-center justify-center bg-[rgba(243,218,218,1)] px-4  gap-15 h-screen">

   

        {/* left side container */}
        <div className="flex flex-col items-center justify-center  space-y-4 w-1/2   rounded-2xl p-8 text-center h-150 w-100 shadow-[0_40px_80px_rgba(236,72,153,0.35)]">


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
        <div className="flex flex-col w-1/2 bg-white rounded-t-2xl rounded-b-none p-8 h-140 w-120 ">  

          <div className="flex items-center justify-between ">
            <h3 className="text-xl font-semibold text-blue-600">
              Login to your Account
            </h3>

            <img
              src={loginImg}
              alt="image"
              className="h-[200px] w-[200px]"
            />
          </div>

          <form className="space-y-4">

              
              <div className="flex items-center gap-2 mb-1 mt-0">
                 <Mail className="w-4 h-4 text-pink-500" />
              <p className="text-sm text-gray-600 ">Email Id</p>
                  </div>
              <input
                type="email"
                placeholder="Enter Your Email"
                className="border border-gray-300 rounded-lg px-4 py-2 w-full h-15 focus:outline-none focus:ring-2 focus:ring-red-300"
              />
            
            

        
                <div className="flex items-center gap-2 mb-1">
                          <Lock className="w-4 h-4 text-pink-500" />
                         <p className="text-sm text-gray-600">Password</p>
                  </div>

              <div className="relative">
    <input
      type={showPassword ? "text" : "password"}
      placeholder="Enter Your Password"
      className="border border-gray-300 rounded-lg px-4 py-2 w-full h-15 pr-10 focus:outline-none focus:ring-2 focus:ring-red-300"
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
      aria-label="Toggle password visibility"
    >
      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  </div>
          

            <div className="text-right">
              <a
             href="/forget-password"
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
          <p className="text-xs text-center text-black-400 mb-0 mt-7">
              Authorized personnel only
            </p>

        </div>
      </div>
  
  );
};

export default Login;
