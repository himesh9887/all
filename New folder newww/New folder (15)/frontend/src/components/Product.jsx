import React, { useState, useEffect } from "react";

const Product = () => {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [editId, setEditId] = useState(null);

  // ================= GET ALL DATA =================
  const getData = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/get");

    if (!response.ok) {
      throw new Error("Server Error");
    }

    const result = await response.json();

    // Sirf array hi set karo
    if (Array.isArray(result.data)) {
      setData(result.data);
    } else if (Array.isArray(result)) {
      setData(result);
    } else {
      setData([]); // fallback
    }

  } catch (error) {
    console.log("Fetch Error:", error.message);
    setData([]);
  }
};


  useEffect(() => {
    getData();
  }, []);

  // ================= ADD + UPDATE =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editId
        ? `http://localhost:5000/api/update/${editId}`
        : "http://localhost:5000/api/add";

      const method = editId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          salary,
          email,
          company,
        }),
      });

      await response.json();

      // reset form
      setName("");
      setSalary("");
      setEmail("");
      setCompany("");
      setEditId(null);

      getData(); // refresh list
    } catch (error) {
      console.log("Submit Error:", error);
    }
  };

  // ================= EDIT =================
  const handleEdit = (item) => {
    setName(item.name);
    setSalary(item.salary);
    setEmail(item.email);
    setCompany(item.company);
    setEditId(item._id);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/delete/${id}`, {
        method: "DELETE",
      });

      getData(); // refresh after delete
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  return (
   <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] p-8 relative overflow-hidden font-poppins">
  
  {/* Animated Background Circles */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute top-0 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
    <div className="absolute top-0 -right-40 w-80 h-80 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
    <div className="absolute -bottom-40 left-20 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
    <div className="absolute bottom-40 right-20 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-6000"></div>
  </div>

  {/* Animated Grid Lines */}
  <div className="absolute inset-0" style={{
    backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                     linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
    backgroundSize: '50px 50px'
  }}></div>

  <div className="max-w-7xl mx-auto relative z-10">
    
    {/* Stylish Header */}
    <div className="text-center mb-12 animate-fadeInDown">
      <div className="inline-block relative">
        {/* Glowing Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-2xl opacity-50 animate-pulse"></div>
        
        <div className="relative bg-white/10 backdrop-blur-xl px-8 py-4 rounded-full border border-white/20 inline-flex items-center gap-4 shadow-2xl">
          <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-spin-slow">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            EMPLOYEE<span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">HUB</span>
          </h1>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-ping absolute top-3 right-3"></div>
        </div>
      </div>
      <p className="text-gray-300 mt-4 text-lg animate-fadeInUp animation-delay-300">Manage your workforce with elegance</p>
    </div>

    {/* FORM SECTION - Luxury Design */}
    <div className="flex justify-center mb-16 perspective">
      <div className="w-full max-w-lg bg-white/95 backdrop-blur-xl rounded-[40px] shadow-2xl p-8 border border-white/30 
                    animate-slideInUp hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] transition-all duration-700 
                    transform hover:scale-[1.02] hover:rotate-1"
           style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
        
        {/* Animated Form Header */}
        <div className="relative mb-10">
          {/* Decorative Line */}
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
          
          <div className="flex items-center justify-center gap-4">
            <div className={`p-4 rounded-2xl relative overflow-hidden group
                          ${editId ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 'bg-gradient-to-r from-blue-500 to-purple-600'}`}>
              {/* Animated Icon */}
              <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              {editId ? (
                <svg className="w-7 h-7 text-white animate-pulse-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              ) : (
                <svg className="w-7 h-7 text-white animate-bounce-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              )}
            </div>
            <div>
              <h2 className="text-2xl font-black bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                {editId ? 'UPDATE EMPLOYEE' : 'ADD EMPLOYEE'}
              </h2>
              <p className="text-xs text-gray-500 mt-1">{editId ? 'Modify existing records' : 'Register new team member'}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field - Luxury Style */}
          <div className="group relative transform transition-all duration-300 hover:scale-[1.02]">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
            <div className="relative">
              <label className="absolute -top-2.5 left-4 bg-white px-2 text-xs font-bold text-gray-700 z-10 flex items-center gap-1">
                <span className="text-blue-500">●</span> FULL NAME
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">👤</span>
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl 
                           focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-200 
                           outline-none transition-all duration-300 text-gray-700 font-medium
                           placeholder:text-gray-400 hover:border-blue-300"
                  required
                />
              </div>
            </div>
          </div>

          {/* Salary Field */}
          <div className="group relative transform transition-all duration-300 hover:scale-[1.02]">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
            <div className="relative">
              <label className="absolute -top-2.5 left-4 bg-white px-2 text-xs font-bold text-gray-700 z-10 flex items-center gap-1">
                <span className="text-green-500">●</span> SALARY (₹)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">💰</span>
                <input
                  type="number"
                  placeholder="50000"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl 
                           focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-200 
                           outline-none transition-all duration-300 text-gray-700 font-medium
                           placeholder:text-gray-400 hover:border-green-300"
                  required
                />
              </div>
            </div>
          </div>

          {/* Email Field */}
          <div className="group relative transform transition-all duration-300 hover:scale-[1.02]">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
            <div className="relative">
              <label className="absolute -top-2.5 left-4 bg-white px-2 text-xs font-bold text-gray-700 z-10 flex items-center gap-1">
                <span className="text-purple-500">●</span> EMAIL
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">📧</span>
                <input
                  type="email"
                  placeholder="john@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl 
                           focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-200 
                           outline-none transition-all duration-300 text-gray-700 font-medium
                           placeholder:text-gray-400 hover:border-purple-300"
                  required
                />
              </div>
            </div>
          </div>

          {/* Company Field */}
          <div className="group relative transform transition-all duration-300 hover:scale-[1.02]">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
            <div className="relative">
              <label className="absolute -top-2.5 left-4 bg-white px-2 text-xs font-bold text-gray-700 z-10 flex items-center gap-1">
                <span className="text-orange-500">●</span> COMPANY
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🏢</span>
                <input
                  type="text"
                  placeholder="Tech Corp"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl 
                           focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-200 
                           outline-none transition-all duration-300 text-gray-700 font-medium
                           placeholder:text-gray-400 hover:border-orange-300"
                  required
                />
              </div>
            </div>
          </div>

          {/* Submit Button - 3D Effect */}
          <button
            type="submit"
            className={`
              w-full py-5 px-6 rounded-2xl font-black text-lg relative overflow-hidden 
              transition-all duration-500 transform hover:scale-[1.02] active:scale-95
              group shadow-2xl hover:shadow-3xl
              ${editId 
                ? 'bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500' 
                : 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500'
              }
            `}
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 
                          -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            
            {/* 3D Effect Layers */}
            <div className="absolute inset-0 bg-black/20 transform translate-y-1 group-hover:translate-y-2 transition-transform duration-300 rounded-2xl blur-sm"></div>
            <div className="absolute inset-0 bg-black/10 transform translate-y-0.5 group-hover:translate-y-1 transition-transform duration-300 rounded-2xl"></div>
            
            <span className="relative z-10 flex items-center justify-center gap-3 text-white text-xl tracking-wider">
              {editId ? (
                <>
                  <span className="transform group-hover:rotate-180 transition-transform duration-700">✨</span>
                  UPDATE EMPLOYEE
                  <span className="transform group-hover:translate-x-2 transition-transform duration-300">→</span>
                </>
              ) : (
                <>
                  <span className="transform group-hover:scale-125 transition-transform duration-500">🚀</span>
                  ADD EMPLOYEE
                  <span className="transform group-hover:translate-x-2 transition-transform duration-300">→</span>
                </>
              )}
            </span>
          </button>
        </form>

        {/* Decorative Elements */}
        <div className="mt-6 flex justify-center gap-2">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></span>
          <span className="w-2 h-2 bg-purple-500 rounded-full animate-ping animation-delay-300"></span>
          <span className="w-2 h-2 bg-pink-500 rounded-full animate-ping animation-delay-600"></span>
        </div>
      </div>
    </div>

    {/* EMPLOYEE CARDS SECTION - Luxury Grid */}
    <div className="mt-20">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
            <div className="relative w-14 h-14 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/30 flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-black text-white">
              TEAM <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">MEMBERS</span>
            </h3>
            <p className="text-gray-400 text-sm mt-1">Active employees directory</p>
          </div>
        </div>
        
        {/* Stats Card - Glass Effect */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl px-8 py-4 border border-white/30 
                      transform hover:scale-105 transition-all duration-500 hover:shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
              <span className="text-2xl">💰</span>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-xs">TOTAL SALARY</p>
              <p className="text-2xl font-bold text-white">
                ₹{data.reduce((sum, item) => sum + Number(item.salary), 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((item, index) => (
          <div
            key={item._id}
            className="group relative animate-cardFadeIn"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            {/* Card Glow Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-0 
                          group-hover:opacity-75 transition duration-700 group-hover:duration-200 animate-gradient-xy"></div>
            
            {/* Main Card */}
            <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl overflow-hidden 
                          transform transition-all duration-700 hover:scale-[1.02] hover:-translate-y-2
                          border border-white/50 shadow-2xl">
              
              {/* Card Header with Animated Gradient */}
              <div className="h-32 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
                {/* Animated Waves */}
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/30 rounded-full blur-3xl animate-pulse"></div>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/30 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
                </div>
                
                {/* Decorative Pattern */}
                <div className="absolute inset-0" style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.2) 1px, transparent 1px)`,
                  backgroundSize: '20px 20px'
                }}></div>
                
                {/* Employee Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-white/30 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-full border border-white/50">
                    #{String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                
                {/* Avatar - Floating Effect */}
                <div className="absolute -bottom-10 left-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl 
                              border-4 border-white shadow-2xl flex items-center justify-center
                              transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-700
                              animate-float">
                    <span className="text-4xl group-hover:scale-125 transition-transform duration-500">👨‍💼</span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="pt-14 p-6">
                {/* Employee Name with Hover Effect */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-black text-gray-800 group-hover:text-transparent 
                                 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 
                                 group-hover:bg-clip-text transition-all duration-500">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        <span className="text-lg">📧</span>
                        <span className="group-hover:text-gray-700 transition-colors">{item.email}</span>
                      </span>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping absolute"></span>
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full relative"></span>
                    ACTIVE
                  </span>
                </div>

                {/* Employee Details Grid */}
                <div className="grid grid-cols-2 gap-4 mt-6 p-4 bg-gray-50 rounded-2xl group-hover:bg-gradient-to-r 
                              group-hover:from-blue-50 group-hover:to-purple-50 transition-all duration-700">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-500 mb-1">SALARY</span>
                    <span className="text-xl font-black text-gray-800 flex items-center gap-1">
                      <span className="text-green-500 text-sm">₹</span>
                      {Number(item.salary).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-500 mb-1">COMPANY</span>
                    <span className="font-bold text-gray-800 flex items-center gap-1">
                      <span className="text-orange-500">🏢</span>
                      {item.company}
                    </span>
                  </div>
                </div>

                {/* Action Buttons - 3D Style */}
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex-1 group/btn relative perspective"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl blur-lg 
                                  opacity-0 group-hover/btn:opacity-50 transition-opacity duration-500"></div>
                    <div className="relative bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-3.5 
                                  rounded-2xl font-bold flex items-center justify-center gap-2
                                  transform transition-all duration-300 hover:scale-[1.05] active:scale-95
                                  hover:shadow-2xl hover:-translate-y-1">
                      <svg className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-500" 
                           fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                      EDIT
                    </div>
                  </button>
                  
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="flex-1 group/btn relative perspective"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-rose-600 rounded-2xl blur-lg 
                                  opacity-0 group-hover/btn:opacity-50 transition-opacity duration-500"></div>
                    <div className="relative bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 py-3.5 
                                  rounded-2xl font-bold flex items-center justify-center gap-2
                                  transform transition-all duration-300 hover:scale-[1.05] active:scale-95
                                  hover:shadow-2xl hover:-translate-y-1">
                      <svg className="w-4 h-4 group-hover/btn:scale-90 transition-transform duration-500" 
                           fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      DELETE
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State - Luxury */}
      {data.length === 0 && (
        <div className="relative animate-fadeInUp">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur-2xl opacity-20"></div>
          <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-16 max-w-2xl mx-auto border border-white/30
                        transform hover:scale-105 transition-all duration-700">
            <div className="text-center">
              <div className="text-8xl mb-6 animate-bounce-slow">👥</div>
              <h3 className="text-3xl font-black text-white mb-2">No Employees Yet</h3>
              <p className="text-gray-400 text-lg mb-8">Start building your dream team today</p>
              <div className="flex justify-center gap-4">
                <span className="w-3 h-3 bg-blue-500 rounded-full animate-ping"></span>
                <span className="w-3 h-3 bg-purple-500 rounded-full animate-ping animation-delay-300"></span>
                <span className="w-3 h-3 bg-pink-500 rounded-full animate-ping animation-delay-600"></span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
</div>
  );
};

export default Product;
