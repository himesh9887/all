// import React, { useState, useEffect } from "react";

// const Products = () => {
//   const [products, setProducts] = useState([]);

//   const [name, setName] = useState("");
//   const [price, setPrice] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState("");

//   const fetchProducts1 = async () => {
//     try {
//       fetch("http://localhost:5000/api/get")
//         .then((response) => response.json())
//         .then((result) => setProducts(result.products))
//         .catch((error) => console.error(error));
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const addProduct = async () => {
//     try {
//       const response = await fetch("http://localhost:5000/api/add", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           name,
//           price,
//           description,
//           category,
//         }),
//       });

//       const result = await response.json();

//       // New product list me add karo
//       setProducts([...products, result]);

//       // Inputs clear karo
//       setName("");
//       setPrice("");
//       setDescription("");
//       setCategory("");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     fetchProducts1();
//   }, []);
//   return (
//     <div>
//       <h2>Add Product</h2>

//       <input
//         type="text"
//         value={name}
//         placeholder="Name"
//         onChange={(e) => setName(e.target.value)}
//       />

//       <input
//         type="number"
//         value={price}
//         placeholder="Price"
//         onChange={(e) => setPrice(e.target.value)}
//       />

//       <input
//         type="text"
//         value={description}
//         placeholder="Description"
//         onChange={(e) => setDescription(e.target.value)}
//       />

//       <input
//         type="text"
//         value={category}
//         placeholder="Category"
//         onChange={(e) => setCategory(e.target.value)}
//       />

//       <button onClick={addProduct}>Submit</button>

//       <hr />

//       <h2>Product List</h2>

//       {products.map((item, index) => (
//         <div key={index}>
//           <h4>{item.name}</h4>
//           <p>{item.price}</p>
//           <p>{item.description}</p>
//           <p>{item.category}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Products;


import React, { useState, useEffect } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [editId, setEditId] = useState(null);

  // ================= FETCH =================
  const fetchProducts = async (search = "") => {
    try {
      const url = search 
        ? `http://localhost:5000/api/search?search=${encodeURIComponent(search)}`
        : "http://localhost:5000/api/get";
      const response = await fetch(url);
      const result = await response.json();
      setProducts(result.products || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts(searchTerm);
  }, [searchTerm]);

  // ================= ADD / UPDATE =================
  const handleSubmit = async () => {
    try {
      if (editId) {
        await fetch(`http://localhost:5000/api/update/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, price, description, category }),
        });
        setEditId(null);
      } else {
        await fetch("http://localhost:5000/api/add", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, price, description, category }),
        });
      }

      fetchProducts(searchTerm);

      setName("");
      setPrice("");
      setDescription("");
      setCategory(""); 
    } catch (error) {
      console.log(error);
    }
  };

  // ================= DELETE =================
  const deleteProduct = async (id) => {
    await fetch(`http://localhost:5000/api/delete/${id}`, {
      method: "DELETE",
    });

    fetchProducts(searchTerm); 
  };

  // ================= EDIT =================
  const editProduct = (item) => {
    setName(item.name);
    setPrice(item.price);
    setDescription(item.description);
    setCategory(item.category);
    setEditId(item._id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8">
      
      {/* HEADER */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search products by name, description, or category..."
          className="w-full max-w-md px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-blue-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <h1 className="text-4xl font-bold text-center mb-10">
        Product Management Dashboard
      </h1>

      {/* FORM CARD */}
      <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg mb-12 border border-white/20">

        <h2 className="text-2xl font-semibold mb-6">
          {editId ? "Update Product" : "Add New Product"}
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Product Name"
            className="px-4 py-3 rounded-lg bg-white/20 outline-none focus:ring-2 focus:ring-blue-400"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            className="px-4 py-3 rounded-lg bg-white/20 outline-none focus:ring-2 focus:ring-blue-400"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            type="text"
            placeholder="Category"
            className="px-4 py-3 rounded-lg bg-white/20 outline-none focus:ring-2 focus:ring-blue-400"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="text"
            placeholder="Description"
            className="px-4 py-3 rounded-lg bg-white/20 outline-none focus:ring-2 focus:ring-blue-400"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button
          onClick={handleSubmit}
          className={`mt-6 w-full py-3 rounded-lg font-semibold transition duration-300 ${
            editId
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {editId ? "Update Product" : "Add Product"}
        </button>
      </div>

      {/* PRODUCT LIST */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((item) => (
          <div
            key={item._id}
            className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20 hover:scale-105 transition duration-300"
          >
            <h3 className="text-xl font-bold mb-2">{item.name}</h3>
            <p className="text-green-400 font-semibold mb-1">
              ₹ {item.price}
            </p>
            <p className="text-sm text-gray-300 mb-2">
              {item.description}
            </p>
            <p className="text-sm text-blue-400 mb-4">
              Category: {item.category}
            </p>

            <div className="flex justify-between">
              <button
                onClick={() => editProduct(item)}
                className="px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded-md text-sm"
              >
                Edit
              </button>

              <button
                onClick={() => deleteProduct(item._id)}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 rounded-md text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Products;
