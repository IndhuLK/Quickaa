import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import ForgetPassword from "./pages/auth/ForgetPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import Sidebar from "./components/dashboard/Sidebar";

const App = () => {
  return (
    // <BrowserRouter>
    //   <Routes>
    //     <Route path="/" element={<Login />} />
    //     <Route path="/forget-password" element={<ForgetPassword />} />
    //     <Route path="/reset-password" element={<ResetPassword />} />
    //   </Routes>
    // </BrowserRouter>

    <>
    <Sidebar/>
    
    </>
  );
};

export default App;
