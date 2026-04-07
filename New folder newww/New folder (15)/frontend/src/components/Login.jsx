import React, { useEffect, useState } from "react";
import "../index.css";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [auth, setAuth] = useState("Register");
const navigate = useNavigate()
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* Error Message */
  const [message, setMessage] = useState("");


  const addRegister = async () => {
    console.log("register");

    try {
      const myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");

      const raw = JSON.stringify({
        "name": name,
        "Email": email,
        "password": password
      });

      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
      };

      const response = await fetch("http://localhost:5000/api/register", requestOptions)
      await response.json()
    } catch (error) {
      console.log(error);
      setMessage("Register Error");
    }
  };


  const addLogin = async () => {
    try {
      const myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");

      const raw = JSON.stringify({
        "Email": email,
        "password": password
      });

      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
      };

      const response = await fetch("http://localhost:5000/api/login", requestOptions)
      await response.json()
      navigate("/product")
    } catch (error) {
      console.log(error);
      setMessage("Login Error");
    }
  };


  const addLogout = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/logout", {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      const result = await response.json();
      setMessage(result.message || "Logout Successfully");

      localStorage.removeItem("token");

    } catch (error) {
      console.log(error);
      setMessage("Logout Error");
    }
  };

  useEffect(() => {
    addRegister
  }, [])
  return (
 <div className="min-h-screen bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 flex items-center justify-center p-6 relative overflow-hidden">
  
  {/* Animated Background Elements */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-40 -right-32 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
    
    {/* Floating Particles */}
    {[...Array(20)].map((_, i) => (
      <div
        key={i}
        className="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
        style={{
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${Math.random() * 10 + 10}s`
        }}
      />
    ))}
  </div>

  {/* Main Container */}
  <div className="w-full max-w-6xl relative z-10">
    
    {/* Toggle Buttons */}
    <div className="flex justify-center gap-6 mb-12">
      <button
        onClick={() => setAuth('Register')}
        className={`
          relative px-10 py-4 text-lg font-bold rounded-2xl transition-all duration-500
          transform hover:scale-110 hover:rotate-1 hover:shadow-2xl
          ${auth === 'Register' 
            ? 'bg-white text-purple-600 shadow-[0_20px_50px_rgba(255,255,255,0.3)] before:absolute before:inset-0 before:rounded-2xl before:border-4 before:border-white/50 before:animate-ping' 
            : 'bg-white/10 backdrop-blur-md text-white border-2 border-white/50 hover:bg-white/20'
          }
        `}
      >
        📝 Register
      </button>
      <button
        onClick={() => setAuth('Login')}
        className={`
          relative px-10 py-4 text-lg font-bold rounded-2xl transition-all duration-500
          transform hover:scale-110 hover:-rotate-1 hover:shadow-2xl
          ${auth === 'Login' 
            ? 'bg-white text-purple-600 shadow-[0_20px_50px_rgba(255,255,255,0.3)] before:absolute before:inset-0 before:rounded-2xl before:border-4 before:border-white/50 before:animate-ping' 
            : 'bg-white/10 backdrop-blur-md text-white border-2 border-white/50 hover:bg-white/20'
          }
        `}
      >
        🔐 Login
      </button>
    </div>

    {/* Forms Container */}
    <div className="flex justify-center">
      {auth === 'Register' ? (
        <div className="w-full max-w-md bg-white/95 backdrop-blur-xl p-10 rounded-[40px] shadow-2xl border border-white/50 animate-fadeInUp">
          
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl mx-auto mb-6 flex items-center justify-center transform rotate-12 hover:rotate-0 transition-transform duration-700 shadow-xl">
              <span className="text-5xl">✨</span>
            </div>
            <h2 className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Join Us!
            </h2>
            <p className="text-gray-500">Create your free account</p>
          </div>

          {/* Form Fields */}
          <div className="space-y-5">
            <div className="group">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">👤</span>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl 
                           focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-200 
                           outline-none transition-all duration-300 text-gray-700 font-medium
                           group-hover:border-purple-300"
                />
              </div>
            </div>

            <div className="group">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">📧</span>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl 
                           focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-200 
                           outline-none transition-all duration-300 text-gray-700 font-medium
                           group-hover:border-purple-300"
                />
              </div>
            </div>

            <div className="group">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🔒</span>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl 
                           focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-200 
                           outline-none transition-all duration-300 text-gray-700 font-medium
                           group-hover:border-purple-300"
                />
              </div>
            </div>
          </div>

          {/* Register Button */}
          <button
            onClick={addRegister}
            className="w-full mt-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-2xl
                     font-bold text-lg relative overflow-hidden group transition-all duration-500
                     hover:shadow-[0_10px_40px_rgba(168,85,247,0.4)] hover:scale-[1.02] active:scale-95"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Register Now 🚀
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-pink-700 opacity-0 
                          group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 
                          transition-transform duration-700"></div>
          </button>

          {/* Decorative Elements */}
          <div className="mt-6 text-center text-sm text-gray-400">
            Already have an account?{' '}
            <button onClick={() => setAuth('Login')} className="text-purple-600 font-semibold hover:underline">
              Sign in
            </button>
          </div>
        </div>
      ) : auth === 'Login' ? (
        <div className="w-full max-w-md bg-white/95 backdrop-blur-xl p-10 rounded-[40px] shadow-2xl border border-white/50 animate-fadeInUp">
          
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl mx-auto mb-6 flex items-center justify-center transform -rotate-12 hover:rotate-0 transition-transform duration-700 shadow-xl">
              <span className="text-5xl">👋</span>
            </div>
            <h2 className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Welcome Back!
            </h2>
            <p className="text-gray-500">We missed you</p>
          </div>

          {/* Form Fields */}
          <div className="space-y-5">
            <div className="group">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">📧</span>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl 
                           focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-200 
                           outline-none transition-all duration-300 text-gray-700 font-medium
                           group-hover:border-blue-300"
                />
              </div>
            </div>

            <div className="group">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🔒</span>
                <input
                  type="password"
                  placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl 
                           focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-200 
                           outline-none transition-all duration-300 text-gray-700 font-medium
                           group-hover:border-blue-300"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button className="text-sm text-blue-600 hover:text-blue-800 font-semibold hover:underline transition-all">
                Forgot Password?
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={addLogin}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-2xl
                       font-bold text-lg relative overflow-hidden group transition-all duration-500
                       hover:shadow-[0_10px_40px_rgba(59,130,246,0.4)] hover:scale-[1.02] active:scale-95"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Sign In ✅
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 
                            group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
            
            <button
              onClick={addLogout}
              className="flex-1 bg-gradient-to-r from-red-500 to-rose-600 text-white py-4 px-6 rounded-2xl
                       font-bold text-lg relative overflow-hidden group transition-all duration-500
                       hover:shadow-[0_10px_40px_rgba(239,68,68,0.4)] hover:scale-[1.02] active:scale-95"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Logout 👋
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-rose-700 opacity-0 
                            group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="mt-6 text-center text-sm text-gray-400">
            New here?{' '}
            <button onClick={() => setAuth('Register')} className="text-purple-600 font-semibold hover:underline">
              Create account
            </button>
          </div>
        </div>
      ) : null}
    </div>
  </div>

  {/* Animated Message Toast */}
  {message && (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-slideUp">
      <div className="bg-gray-900/90 backdrop-blur-xl text-white px-8 py-4 rounded-2xl shadow-2xl 
                    border border-white/20 flex items-center gap-3 group hover:scale-105 transition-all">
        <span className="w-3 h-3 bg-green-400 rounded-full animate-ping absolute"></span>
        <span className="w-3 h-3 bg-green-400 rounded-full relative"></span>
        <span className="font-semibold text-lg">{message}</span>
        <span className="text-2xl group-hover:rotate-12 transition-transform">✨</span>
      </div>
    </div>
  )}
</div>


  );
};

export default Login;
