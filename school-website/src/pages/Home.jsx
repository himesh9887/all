// import React from "react";
// import { Link } from "react-router-dom";

// // School Home Page (single-file React + Tailwind component)
// // Drop this file at: src/pages/Home.jsx
// // Assumes Tailwind is configured and you have /assets hero, teachers, gallery images.

// export default function Home() {
//   const stats = [
//     { label: "Students", value: "1,250" },
//     { label: "Teachers", value: "64" },
//     { label: "Classes", value: "11" },
//     { label: "Awards", value: "28" },
//   ];

//   const highlights = [
//     {
//       title: "Balanced Curriculum",
//       desc: "CBSE-aligned academic program plus sports & arts.",
//       icon: (
//         <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 20l9-5-9-5-9 5 9 5z" />
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 12l9-5-9-5-9 5 9 5z" />
//         </svg>
//       ),
//     },
//     {
//       title: "Experienced Faculty",
//       desc: "Qualified teachers who care about each child.",
//       icon: (
//         <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 12c2.21 0 4-1.79 4-4S14.21 4 12 4 8 5.79 8 8s1.79 4 4 4z" />
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 20v-1a4 4 0 014-4h4a4 4 0 014 4v1" />
//         </svg>
//       ),
//     },
//     {
//       title: "Co-curriculars",
//       desc: "Sports, music, drama, coding clubs & more.",
//       icon: (
//         <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z" />
//         </svg>
//       ),
//     },
//   ];

//   const teachers = [
//     { name: "Ms. Asha Verma", subject: "Maths", img: "/assets/teacher1.jpg" },
//     { name: "Mr. Rajesh Kumar", subject: "Science", img: "/assets/teacher2.jpg" },
//     { name: "Ms. Neha Singh", subject: "English", img: "/assets/teacher3.jpg" },
//   ];

//   const notices = [
//     { title: "Annual Sports Day - Jan 10, 2026", date: "Jan 10, 2026" },
//     { title: "Admissions open for Nursery 2026-27", date: "Dec 01, 2025" },
//     { title: "Holiday: Republic Day", date: "Jan 26, 2026" },
//   ];

//   return (
//     <div className="pt-16"> {/* offset for fixed header */}
//       {/* HERO */}
//       <section className="bg-gradient-to-r from-sky-50 to-white py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
//           <div>
//             <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Welcome to SPS — City School</h1>
//             <p className="mt-4 text-lg text-slate-600">A caring school offering strong academics and vibrant co-curriculars — from Nursery to Class 10.</p>

//             <div className="mt-6 flex flex-wrap gap-3">
//               <Link to="/admissions" className="inline-flex items-center px-5 py-3 bg-sky-600 text-white rounded-md shadow hover:bg-sky-700">Apply Now</Link>
//               <a href="/about" className="inline-flex items-center px-4 py-3 border rounded-md text-slate-700 hover:bg-slate-50">Learn More</a>
//             </div>

//             <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
//               {stats.map((s) => (
//                 <div key={s.label} className="bg-white p-4 rounded-lg shadow-sm text-center">
//                   <div className="text-xl font-bold text-sky-600">{s.value}</div>
//                   <div className="text-xs text-gray-500 mt-1">{s.label}</div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="relative">
//             <img src="/assets/hero-school.jpg" alt="School campus" className="rounded-xl shadow-lg w-full object-cover h-80 sm:h-96" onError={(e)=> (e.currentTarget.src = "/assets/hero-placeholder.jpg") }/>
//             <div className="absolute left-6 bottom-6 bg-white/90 dark:bg-slate-900/80 p-3 rounded-lg shadow">
//               <div className="text-sm font-semibold">Open House</div>
//               <div className="text-xs text-gray-500">Dec 20, 2025 • 10:00 AM</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Highlights */}
//       <section className="py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h2 className="text-2xl font-bold text-slate-900">Why Parents Choose Us</h2>
//           <p className="mt-2 text-gray-600">Holistic development with emphasis on academics, values and life-skills.</p>

//           <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {highlights.map((h) => (
//               <div key={h.title} className="p-6 bg-white rounded-lg shadow-sm">
//                 <div className="flex items-center gap-4">
//                   <div className="p-3 bg-sky-50 rounded-md text-sky-600">{h.icon}</div>
//                   <div>
//                     <h3 className="font-semibold text-slate-800">{h.title}</h3>
//                     <p className="text-sm text-gray-500 mt-1">{h.desc}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Admissions CTA strip */}
//       <section className="py-8 bg-sky-600 text-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
//           <div>
//             <h3 className="text-lg font-bold">Admissions open for 2026-27</h3>
//             <p className="text-sm opacity-90">Limited seats in Nursery and primary classes — apply now to reserve a seat.</p>
//           </div>
//           <Link to="/admissions" className="inline-flex items-center px-4 py-2 bg-white text-sky-600 rounded-md font-semibold">Apply Now</Link>
//         </div>
//       </section>

//       {/* Teachers */}
//       <section className="py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between">
//             <h2 className="text-2xl font-bold">Meet Our Teachers</h2>
//             <Link to="/faculty" className="text-sm text-sky-600 hover:underline">See all</Link>
//           </div>

//           <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
//             {teachers.map((t) => (
//               <div key={t.name} className="bg-white p-4 rounded-lg shadow-sm text-center">
//                 <img src={t.img} alt={t.name} onError={(e)=> (e.currentTarget.src = "/assets/teacher-placeholder.jpg")} className="h-28 w-28 object-cover rounded-full mx-auto"/>
//                 <div className="mt-3 font-semibold">{t.name}</div>
//                 <div className="text-sm text-gray-500">{t.subject}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Notices & Events */}
//       <section className="py-12 bg-slate-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
//           <div>
//             <h3 className="text-xl font-bold">Latest Notices</h3>
//             <ul className="mt-4 space-y-3">
//               {notices.map((n) => (
//                 <li key={n.title} className="bg-white p-4 rounded-lg shadow-sm flex items-start justify-between">
//                   <div>
//                     <div className="font-semibold">{n.title}</div>
//                     <div className="text-xs text-gray-500">{n.date}</div>
//                   </div>
//                   <Link to="/notices" className="text-sm text-sky-600">View</Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Gallery preview */}
//           <div>
//             <h3 className="text-xl font-bold">Gallery</h3>
//             <div className="mt-4 grid grid-cols-3 gap-2">
//               <img src="/assets/gallery1.jpg" alt="g1" onError={(e)=> (e.currentTarget.src = "/assets/placeholder-rect.jpg")} className="h-24 w-full object-cover rounded"/>
//               <img src="/assets/gallery2.jpg" alt="g2" onError={(e)=> (e.currentTarget.src = "/assets/placeholder-rect.jpg")} className="h-24 w-full object-cover rounded"/>
//               <img src="/assets/gallery3.jpg" alt="g3" onError={(e)=> (e.currentTarget.src = "/assets/placeholder-rect.jpg")} className="h-24 w-full object-cover rounded"/>
//             </div>
//             <div className="mt-3">
//               <Link to="/gallery" className="text-sm text-sky-600 hover:underline">View full gallery</Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer CTA */}
//       <section className="py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h3 className="text-xl font-bold">Visit our campus</h3>
//           <p className="mt-2 text-gray-600">Schedule a tour and meet our team — we’d love to show you around.</p>
//           <div className="mt-4">
//             <Link to="/contact" className="inline-flex items-center px-4 py-2 border rounded-md">Contact Us</Link>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }




// src/pages/Home.jsx


// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/*
  Full-featured School Home Page (React + Tailwind)
  - Save to: src/pages/Home.jsx
  - Recommended assets (public/assets/):
    hero.jpg, hero-placeholder.jpg, hero-school-small.jpg,
    teacher1.jpg teacher2.jpg teacher3.jpg teacher-placeholder.jpg,
    gallery1.jpg ... gallery6.jpg, placeholder-rect.jpg
*/

export default function Home() {
  const stats = [
    { label: "Students", value: "1,250" },
    { label: "Teachers", value: "64" },
    { label: "Classes", value: "11" },
    { label: "Awards", value: "28" },
  ];

  const highlights = [
    {
      title: "Balanced Curriculum",
      desc: "CBSE-aligned academics, hands-on learning & creative arts.",
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 20l9-5-9-5-9 5 9 5z" />
        </svg>
      ),
    },
    {
      title: "Experienced Faculty",
      desc: "Skilled, caring teachers who support each learner.",
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 12c2.21 0 4-1.79 4-4S14.21 4 12 4 8 5.79 8 8s1.79 4 4 4z" />
        </svg>
      ),
    },
    {
      title: "Clubs & Sports",
      desc: "Music, drama, coding, football, athletics and more.",
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z" />
        </svg>
      ),
    },
  ];

  const teachers = [
    { name: "Ms. Asha Verma", subject: "Mathematics", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQicemPUTwY9p1GrpB_-3wjgxlROd7f6OhsLg&s" },
    { name: "Mr. Rajesh Kumar", subject: "Science", img: "https://img.freepik.com/free-photo/young-man-is-ready-drawing-business-strategy_329181-680.jpg?semt=ais_hybrid&w=740&q=80" },
    { name: "Ms. Neha Singh", subject: "English", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQicemPUTwY9p1GrpB_-3wjgxlROd7f6OhsLg&s" },
  ];

  const notices = [
    { title: "Annual Sports Day - Jan 10, 2026", date: "Jan 10, 2026" },
    { title: "Admissions open for Nursery 2026-27", date: "Dec 01, 2025" },
    { title: "Holiday: Republic Day", date: "Jan 26, 2026" },
  ];

  const gallery = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx1_F4gxU70UkjkLSVmaqxc7HQ5spbSR6JUg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx1_F4gxU70UkjkLSVmaqxc7HQ5spbSR6JUg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx1_F4gxU70UkjkLSVmaqxc7HQ5spbSR6JUg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx1_F4gxU70UkjkLSVmaqxc7HQ5spbSR6JUg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx1_F4gxU70UkjkLSVmaqxc7HQ5spbSR6JUg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx1_F4gxU70UkjkLSVmaqxc7HQ5spbSR6JUg&s",
   
  ];

  // Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState(-1); // -1 = closed

  useEffect(() => {
    function onKey(e) {
      if (lightboxIndex === -1) return;
      if (e.key === "Escape") setLightboxIndex(-1);
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i + 1) % gallery.length);
      if (e.key === "ArrowLeft") setLightboxIndex((i) => (i - 1 + gallery.length) % gallery.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, gallery.length]);

  const openLightbox = (i) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(-1);
  const prevLightbox = () => setLightboxIndex((i) => (i - 1 + gallery.length) % gallery.length);
  const nextLightbox = () => setLightboxIndex((i) => (i + 1) % gallery.length);

  return (
    <div className="pt-16">
      {/* HERO */}
      <section className="relative">
        <div className="h-[420px] md:h-[520px] w-full overflow-hidden rounded-b-2xl">
          <img
            src="https://www.shutterstock.com/shutterstock/photos/1528909094/display_1500/stock-photo-bhopal-india-march-yellow-indian-school-bus-parked-in-front-of-school-building-at-bhopal-1528909094.jpg"
            alt="School campus"
            className="w-full h-full object-cover object-center"
            loading="lazy"
            onError={(e) => (e.currentTarget.src = "/assets/hero-placeholder.jpg")}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-40 relative z-10">
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">SPS — City School</h1>
              <p className="mt-3 text-slate-600 text-sm md:text-base">
                Nurturing curious minds from Nursery to Class 10. Strong academics, caring teachers & vibrant campus life.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/admissions"
                  className="inline-flex items-center px-5 py-3 bg-sky-600 text-white rounded-md shadow hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-300"
                >
                  Apply Now
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center px-4 py-3 border rounded-md text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-100"
                >
                  About Us
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="bg-white p-3 rounded-md text-center border">
                    <div className="text-lg font-bold text-sky-600">{s.value}</div>
                    <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden md:flex justify-center items-center">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx1_F4gxU70UkjkLSVmaqxc7HQ5spbSR6JUg&s"
                alt="Students in class"
                className="rounded-lg shadow-md object-cover w-full h-48"
                loading="lazy"
                onError={(e) => (e.currentTarget.src = "/assets/hero-placeholder.jpg")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">Why Parents Choose Us</h2>
          <p className="mt-2 text-gray-600">Holistic education — academics, values and life skills.</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((h) => (
              <div key={h.title} className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sky-50 rounded-md text-sky-600">{h.icon}</div>
                  <div>
                    <h3 className="font-semibold text-slate-800">{h.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{h.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSIONS STRIP */}
      <section className="py-8 bg-sky-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold">Admissions open for 2026-27</h3>
            <p className="text-sm opacity-90">Limited seats in Nursery & primary classes — apply today.</p>
          </div>
          <Link to="/admissions" className="inline-flex items-center px-4 py-2 bg-white text-sky-600 rounded-md font-semibold">
            Apply Now
          </Link>
        </div>
      </section>

      {/* TEACHERS */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Meet Our Teachers</h2>
            <Link to="/faculty" className="text-sm text-sky-600 hover:underline">
              See all
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {teachers.map((t) => (
              <div key={t.name} className="bg-white p-6 rounded-xl shadow-sm text-center">
                <img
                  src={t.img}
                  alt={t.name}
                  onError={(e) => (e.currentTarget.src = "/assets/teacher-placeholder.jpg")}
                  className="h-28 w-28 object-cover rounded-full mx-auto"
                  loading="lazy"
                />
                <div className="mt-4 font-semibold">{t.name}</div>
                <div className="text-sm text-gray-500">{t.subject}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTICES + GALLERY */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold">Latest Notices</h3>
            <ul className="mt-4 space-y-3">
              {notices.map((n) => (
                <li key={n.title} className="bg-white p-4 rounded-xl shadow-sm flex items-start justify-between">
                  <div>
                    <div className="font-semibold">{n.title}</div>
                    <div className="text-xs text-gray-500">{n.date}</div>
                  </div>
                  <Link to="/notices" className="text-sm text-sky-600">
                    View
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold">Gallery</h3>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {gallery.map((g, i) => (
                <button
                  key={i}
                  onClick={() => openLightbox(i)}
                  className="block w-full h-24 overflow-hidden rounded focus:outline-none focus:ring-2 focus:ring-sky-300"
                  aria-label={`Open gallery image ${i + 1}`}
                >
                  <img
                    src={g}
                    alt={`gallery ${i + 1}`}
                    onError={(e) => (e.currentTarget.src = "/assets/placeholder-rect.jpg")}
                    className="h-24 w-full object-cover rounded"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
            <div className="mt-3">
              <Link to="/gallery" className="text-sm text-sky-600 hover:underline">
                View full gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT CTA */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-xl font-bold">Visit our campus</h3>
          <p className="mt-2 text-gray-600">Schedule a tour and meet our team — we’d love to show you around.</p>
          <div className="mt-4">
            <Link to="/contact" className="inline-flex items-center px-4 py-2 border rounded-md">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* LIGHTBOX / MODAL */}
      {lightboxIndex > -1 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()} /* prevent modal close when clicking content */
          >
            <img
              src={gallery[lightboxIndex]}
              alt={`Gallery ${lightboxIndex + 1}`}
              className="w-full max-h-[80vh] object-contain rounded"
              onError={(e) => (e.currentTarget.src = "/assets/placeholder-rect.jpg")}
            />
            <button
              onClick={closeLightbox}
              className="absolute top-3 right-3 p-2 bg-white/90 rounded-full focus:outline-none"
              aria-label="Close preview"
            >
              ✕
            </button>

            <button
              onClick={prevLightbox}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full focus:outline-none"
              aria-label="Previous image"
            >
              ‹
            </button>

            <button
              onClick={nextLightbox}
              className="absolute right-12 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full focus:outline-none"
              aria-label="Next image"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
