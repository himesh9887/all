import React from "react";

const App = () => {
  return (
    <div className="bg-white text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 shadow-md bg-[#2b1d0e] text-white">
        <h1 className="text-2xl font-bold tracking-wide">BlueLeaf Café & Stay</h1>
        <ul className="hidden md:flex space-x-6 font-medium">
          <li className="hover:text-yellow-400 cursor-pointer">Home</li>
          <li className="hover:text-yellow-400 cursor-pointer">Menu</li>
          <li className="hover:text-yellow-400 cursor-pointer">Rooms</li>
          <li className="hover:text-yellow-400 cursor-pointer">Gallery</li>
          <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')] bg-cover bg-center h-[80vh] flex items-center justify-center">
        <div className="bg-black bg-opacity-50 p-8 rounded-lg text-center">
          <h2 className="text-4xl md:text-6xl text-yellow-400 font-bold mb-4">
            Welcome to BlueLeaf Café & Stay
          </h2>
          <p className="text-white text-lg mb-6">Where comfort meets taste.</p>
          <button className="bg-yellow-400 text-[#2b1d0e] px-6 py-2 rounded-full font-semibold hover:bg-yellow-300 transition">
            Explore Menu
          </button>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-16 px-6 bg-[#fffaf3]" id="menu">
        <h3 className="text-3xl font-bold text-center mb-10 text-[#2b1d0e]">
          Our Special Menu
        </h3>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { name: "Cappuccino", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
            { name: "Blueberry Cake", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
            { name: "Sandwich", img: "https://images.unsplash.com/photo-1604908811779-572e5b4b2b04" },
            { name: "Cold Coffee", img: "https://images.unsplash.com/photo-1570872621285-3df1e266a6a2" },
          ].map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition"
            >
              <img src={item.img} alt={item.name} className="h-48 w-full object-cover" />
              <div className="p-4 text-center">
                <h4 className="text-xl font-semibold text-[#2b1d0e]">{item.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rooms Section */}
      <section className="py-16 px-6 bg-[#f9f7f2]" id="rooms">
        <h3 className="text-3xl font-bold text-center mb-10 text-[#2b1d0e]">
          Stay in Comfort
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Deluxe Room", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
            { name: "Premium Suite", img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2" },
            { name: "Family Room", img: "https://images.unsplash.com/photo-1615874959474-d609969a20ed" },
          ].map((room) => (
            <div
              key={room.name}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition"
            >
              <img src={room.img} alt={room.name} className="h-52 w-full object-cover" />
              <div className="p-4 text-center">
                <h4 className="text-xl font-semibold text-[#2b1d0e]">{room.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 px-6 bg-[#fffaf3]" id="gallery">
        <h3 className="text-3xl font-bold text-center mb-10 text-[#2b1d0e]">
          Gallery
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "https://images.unsplash.com/photo-1498654896293-37aacf113fd9",
            "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
            "https://images.unsplash.com/photo-1528605248644-14dd04022da1",
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24",
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
            "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
          ].map((img, i) => (
            <img
              key={i}
              src={img}
              alt="Gallery"
              className="rounded-xl shadow-md hover:opacity-90 transition"
            />
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 bg-[#2b1d0e] text-white" id="contact">
        <h3 className="text-3xl font-bold text-center mb-8 text-yellow-400">
          Contact Us
        </h3>
        <div className="max-w-xl mx-auto text-center">
          <p>Email: hello@blueleafcafe.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Jaipur, Rajasthan</p>
          <div className="flex justify-center mt-6 space-x-4">
            <a href="#" className="hover:text-yellow-400">Instagram</a>
            <a href="#" className="hover:text-yellow-400">Facebook</a>
            <a href="#" className="hover:text-yellow-400">Twitter</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1c1308] text-yellow-400 text-center py-4">
        <p>© 2025 BlueLeaf Café & Stay | Designed by Himesh</p>
      </footer>
    </div>
  );
};

export default App;
