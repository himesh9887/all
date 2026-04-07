import React from "react";
import { Link } from "react-router-dom";

// Academics page for SPS — City School
// Save as: src/pages/Academics.jsx
// Uses Tailwind CSS. Optional assets: /assets/classroom.jpg, /assets/syllabus.pdf

export default function Academics() {
  const classes = [
    { grade: "Nursery", overview: "Play-based early learning focusing on motor & social skills." },
    { grade: "KG", overview: "Foundational literacy & numeracy with activity-based learning." },
    { grade: "1 - 5 (Primary)", overview: "Strong basics in language, maths, EVS with art & sports." },
    { grade: "6 - 8 (Middle)", overview: "Concept-building, lab work and project-based learning." },
    { grade: "9 - 10 (Senior)", overview: "Exam-focused preparation, critical thinking & assessments." },
  ];

  const subjects = [
    "English",
    "Hindi",
    "Mathematics",
    "Science",
    "Social Studies",
    "Computer Science",
    "Art & Craft",
    "Physical Education",
    "Value Education",
  ];

  const assessment = [
    { term: "Term I", desc: "Formative assessments, projects and half-yearly exams." },
    { term: "Term II", desc: "Revision, practicals and final exams with continuous evaluation." },
  ];

  const sampleTimetable = [
    { time: "8:30 - 9:15", subject: "Assembly / Morning Activity" },
    { time: "9:15 - 10:00", subject: "Language (English/Hindi)" },
    { time: "10:00 - 10:45", subject: "Mathematics" },
    { time: "10:45 - 11:00", subject: "Break" },
    { time: "11:00 - 11:45", subject: "Science / EVS" },
    { time: "11:45 - 12:30", subject: "Computer / Art" },
    { time: "12:30 - 1:15", subject: "Physical Education / Activity" },
  ];

  return (
    <div className="pt-16">
      <section className="bg-gradient-to-r from-sky-50 to-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Academics at SPS</h1>
            <p className="mt-4 text-gray-600">A structured, child-friendly curricular programme from Nursery to Class 10 that balances conceptual learning with hands-on activities.</p>

            <div className="mt-6 flex gap-3">
              <a href="/assets/syllabus.pdf" className="inline-flex items-center px-4 py-2 bg-sky-600 text-white rounded-md" target="_blank" rel="noreferrer">Download Syllabus</a>
              <Link to="/admissions" className="inline-flex items-center px-4 py-2 border rounded-md">Apply</Link>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src="/assets/classroom.jpg" alt="Classroom" className="w-full h-64 object-cover" onError={(e) => (e.currentTarget.src = "/assets/hero-placeholder.jpg")} />
          </div>
        </div>
      </section>

      {/* Classes overview */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Class-wise Approach</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {classes.map((c) => (
              <div key={c.grade} className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-lg font-semibold text-slate-800">{c.grade}</div>
                <p className="mt-2 text-sm text-gray-600">{c.overview}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Core Subjects</h2>
          <p className="mt-2 text-gray-600">Below are the subjects taught across grades (varies by class).</p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {subjects.map((s) => (
              <div key={s} className="bg-white p-4 rounded-lg shadow-sm text-center">
                <div className="font-semibold">{s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Assessment & Reports</h2>
          <p className="mt-2 text-gray-600">We follow continuous & comprehensive evaluation with periodic reports and parent-teacher meetings.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {assessment.map((a) => (
              <div key={a.term} className="bg-white p-6 rounded-xl shadow-sm">
                <div className="font-semibold">{a.term}</div>
                <div className="text-sm text-gray-600 mt-2">{a.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timetable sample */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Sample Daily Timetable (Primary)</h2>
          <div className="mt-4 overflow-hidden rounded-xl border bg-white">
            <table className="w-full text-left">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-4 py-3 text-sm font-medium">Time</th>
                  <th className="px-4 py-3 text-sm font-medium">Activity / Subject</th>
                </tr>
              </thead>
              <tbody>
                {sampleTimetable.map((r) => (
                  <tr key={r.time} className="border-t">
                    <td className="px-4 py-3 text-sm">{r.time}</td>
                    <td className="px-4 py-3 text-sm">{r.subject}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Learning support */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold">Learning Support & Extra Help</h2>
            <p className="mt-2 text-gray-600">We provide remedial teaching, extra practice sessions, and mentorship for students who need additional help. Our teachers run after-school support classes and small-group learning when required.</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="font-semibold">Remedial Classes</div>
                <div className="text-sm text-gray-600 mt-1">Extra help for students falling behind material.</div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="font-semibold">Enrichment Clubs</div>
                <div className="text-sm text-gray-600 mt-1">Advanced activities for strong learners (coding, math club).</div>
              </div>
            </div>
          </div>

          <aside className="bg-white p-6 rounded-xl shadow-sm">
            <h4 className="font-semibold">Academic Contacts</h4>
            <div className="mt-3 text-sm text-gray-600">
              <div><strong>Academic Coordinator:</strong> Ms. Priya Rao</div>
              <div className="mt-2">Email: <a className="text-sky-600" href="mailto:academics@sps.school">academics@sps.school</a></div>
              <div className="mt-1">Phone: <a className="text-sky-600" href="tel:+919876543210">+91 98765 43210</a></div>
            </div>
          </aside>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-12 bg-sky-600 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold">Want the full syllabus?</h3>
            <p className="text-sm opacity-90">Download the detailed syllabus and curriculum documents.</p>
          </div>
          <a href="/assets/syllabus.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center px-4 py-2 bg-white text-sky-600 rounded-md font-semibold">Download Syllabus</a>
        </div>
      </section>
    </div>
  );
}
