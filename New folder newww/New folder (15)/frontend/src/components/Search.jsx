import React, { useEffect, useMemo, useState } from "react";

const Search = () => {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [addLoading, setAddLoading] = useState(false);
  const [addMessage, setAddMessage] = useState("");

  const getData = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/get");

      if (!response.ok) {
        throw new Error("Failed to fetch records");
      }

      const result = await response.json();

      if (Array.isArray(result?.data)) {
        setRecords(result.data);
      } else if (Array.isArray(result)) {
        setRecords(result);
      } else {
        setRecords([]);
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filteredRecords = useMemo(() => {
    const text = submittedQuery.trim().toLowerCase();

    if (!text) {
      return records;
    }

    return records.filter((item) => {
      const values = [
        item?.name,
        item?.email,
        item?.company,
        item?.salary,
        item?.address?.city,
        item?.address?.state,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return values.includes(text);
    });
  }, [records, submittedQuery]);

  const handleSearch = (event) => {
    event.preventDefault();
    setSubmittedQuery(query.trim());
  };

  const handleClear = () => {
    setQuery("");
    setSubmittedQuery("");
  };

  const handleAddData = async (event) => {
    event.preventDefault();
    setAddLoading(true);
    setAddMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/add", {
        method: "POST",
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

      if (!response.ok) {
        throw new Error("Data add failed");
      }

      setName("");
      setSalary("");
      setEmail("");
      setCompany("");
      setAddMessage("Data added successfully");
      await getData();
    } catch (err) {
      setAddMessage(err.message || "Unable to add data");
    } finally {
      setAddLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Search Records</h1>

        <form
          onSubmit={handleAddData}
          className="grid sm:grid-cols-2 gap-3 mb-8 bg-gray-900 p-4 rounded-md border border-gray-800"
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="px-4 py-3 rounded-md bg-gray-950 border border-gray-700 outline-none focus:border-blue-500"
            required
          />
          <input
            type="number"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="Salary"
            className="px-4 py-3 rounded-md bg-gray-950 border border-gray-700 outline-none focus:border-blue-500"
            required
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="px-4 py-3 rounded-md bg-gray-950 border border-gray-700 outline-none focus:border-blue-500"
            required
          />
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company"
            className="px-4 py-3 rounded-md bg-gray-950 border border-gray-700 outline-none focus:border-blue-500"
            required
          />

          <button
            type="submit"
            disabled={addLoading}
            className="sm:col-span-2 px-5 py-3 rounded-md bg-green-600 hover:bg-green-700 disabled:opacity-70 transition-colors"
          >
            {addLoading ? "Adding..." : "Add Data"}
          </button>

          {addMessage && (
            <p className="sm:col-span-2 text-sm text-gray-300">{addMessage}</p>
          )}
        </form>

        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-3 mb-6"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, company, city..."
            className="flex-1 px-4 py-3 rounded-md bg-gray-900 border border-gray-700 outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="px-5 py-3 rounded-md bg-blue-600 hover:bg-blue-700 transition-colors"
          >
            Search
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="px-5 py-3 rounded-md bg-gray-700 hover:bg-gray-600 transition-colors"
          >
            Clear
          </button>
        </form>

        {loading && <p>Loading records...</p>}
        {error && <p className="text-red-400">{error}</p>}

        {!loading && !error && (
          <p className="text-gray-300 mb-4">
            Found {filteredRecords.length} result
            {filteredRecords.length === 1 ? "" : "s"}
            {submittedQuery ? ` for "${submittedQuery}"` : ""}.
          </p>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          {filteredRecords.map((item) => (
            <article
              key={item._id}
              className="bg-gray-900 border border-gray-800 rounded-lg p-4"
            >
              <h3 className="text-lg font-semibold">{item.name || "N/A"}</h3>
              <p className="text-gray-300">{item.email || "N/A"}</p>
              <p className="text-gray-300">{item.company || "N/A"}</p>
              <p className="text-gray-300">Salary: {item.salary || "N/A"}</p>
              {item.address && (
                <p className="text-gray-400 text-sm mt-2">
                  {item.address.city || ""} {item.address.state || ""}
                </p>
              )}
            </article>
          ))}
        </div>

        {!loading && !error && filteredRecords.length === 0 && (
          <p className="text-gray-400 mt-6">No matching records found.</p>
        )}
      </div>
    </section>
  );
};

export default Search;
