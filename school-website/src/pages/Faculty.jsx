import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

// Faculty page for SPS — City School
// Save as: src/pages/Faculty.jsx
// Tailwind CSS required. Put teacher images into public/assets/ (teacher1.jpg ...)

const FACULTY = [
  { id: 1, name: "Ms. Asha Verma", subject: "Mathematics", email: "asha.verma@sps.school", phone: "+91 98765 43211", img: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/201709/yt-story_647_090517015649.jpg?VersionId=wIQL131pthcasFzFyaoG5zYUwtLu961c&size=690:388", dept: "Academics" },
  { id: 2, name: "Mr. Rajesh Kumar", subject: "Science", email: "rajesh.kumar@sps.school", phone: "+91 98765 43212", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUlp403QhpVJTYsl246Mtcsgs28HlrlOynGA&s", dept: "Academics" },
  { id: 3, name: "Ms. Neha Singh", subject: "English", email: "neha.singh@sps.school", phone: "+91 98765 43213", img: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/201709/yt-story_647_090517015649.jpg?VersionId=wIQL131pthcasFzFyaoG5zYUwtLu961c&size=690:388", dept: "Languages" },
  { id: 4, name: "Mr. Amit Joshi", subject: "Physical Education", email: "amit.joshi@sps.school", phone: "+91 98765 43214", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUlp403QhpVJTYsl246Mtcsgs28HlrlOynGA&s", dept: "Sports" },
  { id: 5, name: "Ms. Ritu Sharma", subject: "Art & Craft", email: "ritu.sharma@sps.school", phone: "+91 98765 43215", img: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/201709/yt-story_647_090517015649.jpg?VersionId=wIQL131pthcasFzFyaoG5zYUwtLu961c&size=690:388", dept: "Arts" },
  { id: 6, name: "Mr. Sandeep Rao", subject: "Computer Science", email: "sandeep.rao@sps.school", phone: "+91 98765 43216", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUlp403QhpVJTYsl246Mtcsgs28HlrlOynGA&s", dept: "Computer" },
];

export default function Faculty() {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [selected, setSelected] = useState(null); // selected teacher for modal

  const departments = useMemo(() => ["All", ...Array.from(new Set(FACULTY.map((f) => f.dept)))], []);

  const filtered = useMemo(() => {
    return FACULTY.filter((f) => {
      if (dept !== "All" && f.dept !== dept) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return f.name.toLowerCase().includes(q) || f.subject.toLowerCase().includes(q) || f.dept.toLowerCase().includes(q);
    });
  }, [query, dept]);



  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold">Our Faculty</h1>
            <p className="mt-2 text-sm text-gray-600">Meet our experienced, caring team of teachers and staff.</p>
          </div>

        
        </div>

        {/* Controls */}
        <div className="mt-6 flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-6">
          <div className="flex items-center gap-2">
            <label htmlFor="dept" className="text-sm text-gray-600">Department:</label>
            <select id="dept" value={dept} onChange={(e) => setDept(e.target.value)} className="px-3 py-2 border rounded">
              {departments.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 flex-1">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, subject or dept" className="w-full px-3 py-2 border rounded" />
            <button onClick={() => { setQuery(''); setDept('All'); }} className="px-3 py-2 border rounded">Reset</button>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((t) => (
            <article key={t.id} className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center text-center">
              <img src={t.img} alt={t.name} onError={(e) => (e.currentTarget.src = '/assets/teacher-placeholder.jpg')} className="h-28 w-28 rounded-full object-cover" />
              <div className="mt-3 font-semibold">{t.name}</div>
              <div className="text-sm text-gray-500">{t.subject}</div>
              <div className="text-xs text-gray-400 mt-1">{t.dept}</div>

              <div className="mt-3 flex gap-2">
                <button onClick={() => setSelected(t)} className="px-3 py-1 text-sm border rounded">View</button>
                <a href={`mailto:${t.email}`} className="px-3 py-1 text-sm bg-sky-600 text-white rounded">Email</a>
              </div>
            </article>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full text-center text-gray-500">No matches found.</div>
          )}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-4">
              <img src={selected.img} alt={selected.name} onError={(e) => (e.currentTarget.src = '/assets/teacher-placeholder.jpg')} className="h-20 w-20 rounded-full object-cover" />
              <div>
                <div className="font-semibold text-lg">{selected.name}</div>
                <div className="text-sm text-gray-600">{selected.subject} • {selected.dept}</div>
                <div className="text-sm mt-2 text-gray-700">Email: <a href={`mailto:${selected.email}`} className="text-sky-600">{selected.email}</a></div>
                <div className="text-sm text-gray-700">Phone: <a href={`tel:${selected.phone}`} className="text-sky-600">{selected.phone}</a></div>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-600">
              <p>Bio: Dedicated educator with years of experience and passion for student success. (Replace with real bio.)</p>
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setSelected(null)} className="px-3 py-2 border rounded">Close</button>
              <a href={`mailto:${selected.email}`} className="px-3 py-2 bg-sky-600 text-white rounded">Contact</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
