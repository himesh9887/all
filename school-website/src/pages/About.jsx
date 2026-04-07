import React from "react";
import { Link } from "react-router-dom";

// About page for SPS — City School
// Save as: src/pages/About.jsx
// Uses Tailwind CSS. Put images in public/assets/ (principal.jpg, campus1.jpg, facility1.jpg, timeline1.jpg)

export default function About() {
  return (
    <div className="pt-16">
      <section className="bg-gradient-to-r from-sky-50 to-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900">About SPS — City School</h1>
              <p className="mt-4 text-gray-600">SPS (City School) is a community-focused school offering quality education from Nursery to Class 10. We combine strong academics with co-curricular activities and a safe, nurturing environment.</p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-3 bg-sky-50 rounded-md text-sky-600">🎓</div>
                  <div>
                    <h3 className="font-semibold">Academics with Care</h3>
                    <p className="text-sm text-gray-500">CBSE-aligned curriculum, small class sizes and personalised support.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-3 bg-sky-50 rounded-md text-sky-600">🏫</div>
                  <div>
                    <h3 className="font-semibold">Safe Campus</h3>
                    <p className="text-sm text-gray-500">Well-maintained classrooms, CCTV-monitored common areas and trained staff.</p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Link to="/admissions" className="inline-flex items-center px-4 py-2 bg-sky-600 text-white rounded-md">Apply Now</Link>
                <Link to="/contact" className="ml-3 inline-flex items-center px-4 py-2 border rounded-md">Contact</Link>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg">
              <img src="https://www.shutterstock.com/shutterstock/photos/1528909094/display_1500/stock-photo-bhopal-india-march-yellow-indian-school-bus-parked-in-front-of-school-building-at-bhopal-1528909094.jpg" alt="Campus" className="w-full h-64 object-cover" onError={(e)=> (e.currentTarget.src = "/assets/hero-placeholder.jpg")} />
            </div>
          </div>
        </div>
      </section>

      {/* Mission + Vision */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-bold">Our Mission</h2>
            <p className="mt-3 text-gray-600">To nurture confident, responsible and academically strong students who can think critically and act compassionately in the world.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-bold">Our Vision</h2>
            <p className="mt-3 text-gray-600">To be a leading neighborhood school that prepares learners for the future while preserving human values, creativity and curiosity.</p>
          </div>
        </div>
      </section>

      {/* Principal message + values */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold">Message from the Principal</h2>
            <p className="mt-4 text-gray-700">Welcome to SPS. Our commitment is to provide a balanced education where each child is respected and encouraged. We believe in learning by doing and in building habits that serve children for life.</p>

            <p className="mt-3 text-gray-600">We focus on academic rigour, emotional well-being and opportunities for students to discover strengths in arts, sports and leadership. Thank you for trusting us with your child's education.</p>

            <div className="mt-6 flex items-center gap-4">
              <img src="/assets/principal.jpg" alt="Principal" className="h-20 w-20 rounded-full object-cover" onError={(e)=> (e.currentTarget.src = "/assets/teacher-placeholder.jpg")} />
              <div>
                <div className="font-semibold">Dr. Sunita Sharma</div>
                <div className="text-sm text-gray-500">Principal</div>
              </div>
            </div>
          </div>

          <aside className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold">Our Core Values</h3>
            <ul className="mt-3 text-sm text-gray-600 space-y-2">
              <li>Respect & empathy</li>
              <li>Curiosity & creativity</li>
              <li>Integrity & responsibility</li>
              <li>Community service</li>
            </ul>
          </aside>
        </div>
      </section>

      {/* History / Timeline */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Our Journey</h2>
          <p className="text-gray-600 mt-2">From a small neighbourhood school to a trusted educational institution — here are a few milestones.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <div className="text-2xl font-bold text-sky-600">1998</div>
              <div className="mt-2 text-sm text-gray-600">Founded as a primary school</div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <div className="text-2xl font-bold text-sky-600">2008</div>
              <div className="mt-2 text-sm text-gray-600">Expanded to middle school grades</div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <div className="text-2xl font-bold text-sky-600">2018</div>
              <div className="mt-2 text-sm text-gray-600">Introduced modern science labs & computer lab</div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Facilities</h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <img src="https://www.mgu.ac.in/uploads/2017/09/library1.jpg" alt="Library" className="h-28 w-full object-cover rounded-md" onError={(e)=> (e.currentTarget.src = "/assets/placeholder-rect.jpg")} />
              <div className="mt-3 font-semibold">Library</div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz_lPjUAB-9WfGEaulyx9-V9Bf02SKAzk9EA&s" alt="Lab" className="h-28 w-full object-cover rounded-md" onError={(e)=> (e.currentTarget.src = "/assets/placeholder-rect.jpg")} />
              <div className="mt-3 font-semibold">Science Labs</div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlavzJcnD3meTmnwZ4K5gW7eXy6GOdUaaHjA&s" alt="Playground" className="h-28 w-full object-cover rounded-md" onError={(e)=> (e.currentTarget.src = "/assets/placeholder-rect.jpg")} />
              <div className="mt-3 font-semibold">Playground</div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxnNjJ9SNp3OcaJxi09RzqKFx1pIsMBLwgLw&s" alt="Transport" className="h-28 w-full object-cover rounded-md" onError={(e)=> (e.currentTarget.src = "/assets/placeholder-rect.jpg")} />
              <div className="mt-3 font-semibold">Transport</div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Achievements</h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <div className="text-3xl font-bold text-sky-600">28</div>
              <div className="mt-2 text-sm text-gray-600">Inter-school awards</div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <div className="text-3xl font-bold text-sky-600">95%</div>
              <div className="mt-2 text-sm text-gray-600">Pass rate in latest exams</div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
              <div className="text-3xl font-bold text-sky-600">120+</div>
              <div className="mt-2 text-sm text-gray-600">Active clubs & activities</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA to contact */}
      <section className="py-12 bg-sky-600 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold">Want to know more?</h3>
            <p className="text-sm opacity-90">Schedule a visit or request the prospectus.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/contact" className="inline-flex items-center px-4 py-2 bg-white text-sky-600 rounded-md font-semibold">Contact Us</Link>
            <Link to="/admissions" className="inline-flex items-center px-4 py-2 border rounded-md">Apply Now</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
  