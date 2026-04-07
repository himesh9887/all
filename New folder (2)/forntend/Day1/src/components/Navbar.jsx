// import React, { useEffect, useState } from "react";

// const Login = () => {

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");


//   const addRegister = async () => {
//     try {
//       const response = await fetch("http://localhost:5000/api/register", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           name,
//           email,
//           password
//         })
//       });

//       const result = await response.json();
//       setMessage(result.message || "Registered");
//     } catch (error) {
//       console.log(error);
//       setMessage("Register Error");
//     }
//   };


//   const addLogin = async () => {
//     try {
//       const response = await fetch("http://localhost:5000/api/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           email,
//           password
//         })
//       });

//       const result = await response.json();
//       setMessage(result.message || "Login ");

 
//       if (result.token) {
//         localStorage.setItem("token", result.token);
//       }

//     } catch (error) {
//       console.log(error);
//       setMessage("Login Error");
//     }
//   };

  
//   const addLogout = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       const response = await fetch("http://localhost:5000/api/logout", {
//         method: "PUT",
//         headers: {
//           "Authorization": `Bearer ${token}`
//         }
//       });

//       const result = await response.json();
//       setMessage(result.message || "out Successfully");

//       localStorage.removeItem("token");

//     } catch (error) {
//       console.log(error);
//       setMessage("Logout Error");
//     }
//   };

//   useEffect (()=>{
//     addRegister()
//   }, [])
//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Register / Login</h2>

//       <input
//         type="text"
//         placeholder="Name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />
//       <br /><br />

//       <input
//         type="email"
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />
//       <br /><br />

//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <br /><br />

//       <button onClick={addRegister}>Register</button>
//       <button onClick={addLogin} style={{ marginLeft: "10px" }}>
//         Login
//       </button>
//       <button onClick={addLogout} style={{ marginLeft: "10px" }}>
//         Logout
//       </button>

//       <p>{message}</p>
//     </div>
//   );
// };

// export default Login;











import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // "login" or "register"
  const [searchTerm, setSearchTerm] = useState(""); 

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  // ================= REGISTER =================
  const addRegister = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const result = await response.json();
      setMessage(result.message || "Registered Successfully");
      if (result.token) {
        localStorage.setItem("token", result.token);
        setIsLoggedIn(true);
        setShowAuth(false);
      }
    } catch (error) {
      console.log(error);
      setMessage("Register Error");
    }
  };

  // ================= LOGIN =================
  const addLogin = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const result = await response.json();
      setMessage(result.message || "Login Successful");

      if (result.token) {
        localStorage.setItem("token", result.token);
        setIsLoggedIn(true);
        setShowAuth(false);
      }
    } catch (error) {
      console.log(error);
      setMessage("Login Error");
    }
  };

  // ================= LOGOUT =================
  const addLogout = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/logout", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();
      setMessage(result.message || "Logout Successfully");

      localStorage.removeItem("token");
      setIsLoggedIn(false);
    } catch (error) {
      console.log(error);
      setMessage("Logout Error");
    }
  };

  const toggleAuth = () => {
    setShowAuth(!showAuth);
    setName("");
    setEmail("");
    setPassword("");
    setMessage("");
  };

  const switchAuthMode = () => {
    setAuthMode(authMode === "login" ? "register" : "login");
    setMessage("");
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-900 to-purple-900 shadow-lg p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-white">E-Shop</h1>
          <input
            type="text"
            placeholder="Search products..."
            className="px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-blue-400 w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-4">
          {isLoggedIn ? (
            <>
              <span className="text-white">Welcome back!</span>
              <button
                onClick={addLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-300"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={toggleAuth}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-300"
              >
                {showAuth ? "Close" : "Login/Register"}
              </button>
            </>
          )}
        </div>
      </div>

      {showAuth && (
        <div className="mt-4 max-w-md mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <div className="flex justify-center mb-4">
            <button
              onClick={switchAuthMode}
              className="text-white font-semibold underline"
            >
              Switch to {authMode === "login" ? "Register" : "Login"}
            </button>
          </div>
          <h3 className="text-xl font-bold text-center text-white mb-4">
            {authMode === "login" ? "Login" : "Register"}
          </h3>
          {authMode === "register" && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full mb-3 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-purple-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}
          <input
            type="email"
            placeholder="Email Address"
            className="w-full mb-3 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-purple-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full mb-4 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-purple-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="flex gap-3">
            <button
              onClick={authMode === "login" ? addLogin : addRegister}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition duration-300 font-semibold"
            >
              {authMode === "login" ? "Login" : "Register"}
            </button>
            <button
              onClick={toggleAuth}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-lg transition duration-300"
            >
              Cancel
            </button>
          </div>
          {message && (
            <p className="text-center text-white font-semibold mt-2">
              {message}
            </p>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
 