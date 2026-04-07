import React, { useState } from "react";

// Improved Admissions page for SPS — City School
// Save as: src/pages/Admissions.jsx (this file replaces any previous Admissions.jsx)
// Features:
// - Clean responsive UI (single column on mobile, two-column on desktop)
// - Client-side validation with user-friendly messages
// - Photo preview + multiple document attachments (previews only, not uploaded)
// - Stepper-like visual for required documents
// - Demo submit flow with success modal
// - Accessible labels and focus styles

export default function Admissions() {
  const initial = {
    studentName: "",
    dob: "",
    gender: "",
    classApplying: "",
    parentName: "",
    phone: "",
    email: "",
    address: "",
    previousSchool: "",
  };

  const [form, setForm] = useState(initial);
  const [photo, setPhoto] = useState(null); // { url, name }
  const [docs, setDocs] = useState([]); // array of { url, name }
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((e) => ({ ...e, [name]: null }));
  }

  function handlePhoto(e) {
    const file = e.target.files?.[0];
    if (!file) return setPhoto(null);
    setPhoto({ url: URL.createObjectURL(file), name: file.name, size: file.size });
  }
  function handleDocs(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const newDocs = files.map((f) => ({ url: URL.createObjectURL(f), name: f.name, size: f.size }));
    setDocs((d) => [...d, ...newDocs]);
  }

  function removeDoc(idx) {
    setDocs((d) => d.filter((_, i) => i !== idx));
  }

  function validate() {
    const errs = {};
    if (!form.studentName.trim()) errs.studentName = "Student name is required.";
    if (!form.classApplying) errs.classApplying = "Please select the class you're applying for.";
    if (!form.parentName.trim()) errs.parentName = "Parent/guardian name is required.";
    if (!form.phone.trim()) errs.phone = "Phone number is required.";
    // basic phone/email checks
    if (form.phone && !/^\+?\d{7,15}$/.test(form.phone.replace(/\s+/g, ""))) errs.phone = "Enter a valid phone number (digits only).";
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = "Enter a valid email address.";
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      const first = Object.keys(errs)[0];
      document.querySelector(`[name="${first}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    // simulate network call
    await new Promise((r) => setTimeout(r, 900));

    // In a real app: build FormData and POST to server or upload files to storage
    // Example (not performed here):
    // const fd = new FormData(); fd.append('studentName', form.studentName); fd.append('photo', photoFile); ...

    console.log("Admissions submission:", { form, photo, docs });
    setSubmitting(false);
    setSuccess(true);
  }

  function resetForm() {
    setForm(initial);
    setPhoto(null);
    setDocs([]);
    setErrors({});
  }

  const classes = ["Nursery", "LKG", "UKG", ...Array.from({ length: 11 }, (_, i) => `${i + 1}`)];

  return (
    <div className="pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: info & checklist */}
          <aside className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm sticky top-24">
            <h2 className="text-xl font-semibold">Admissions — SPS</h2>
            <p className="mt-2 text-sm text-gray-600">Fill this application to start the admissions process. We'll contact you with next steps once your application is received.</p>

            <div className="mt-6">
              <h3 className="font-semibold">Required documents (during admission)</h3>
              <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                <li>Birth certificate</li>
                <li>3 passport-size photographs</li>
                <li>Previous school TC (if applicable)</li>
                <li>Aadhar / Parent ID</li>
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold">Office</h3>
              <div className="text-sm text-gray-600 mt-2">Main Road, Your City, 123456</div>
              <div className="mt-2"><a href="tel:+919876543210" className="text-sky-600">+91 98765 43210</a></div>
              <div className="mt-1"><a href="mailto:admissions@sps.school" className="text-sky-600">admissions@sps.school</a></div>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold">Open seats</h3>
              <div className="mt-2 text-sm text-gray-600">Seats vary by class. Apply early for Nursery & lower grades.</div>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold">Fee brochure</h3>
              <a href="/assets/fee-brochure.pdf" className="inline-flex items-center gap-2 px-3 py-2 bg-sky-600 text-white rounded mt-2" target="_blank" rel="noreferrer">Download PDF</a>
            </div>
          </aside>

          {/* Right: form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
            <h1 className="text-2xl font-extrabold">Application Form</h1>
            <p className="mt-2 text-sm text-gray-600">Provide accurate details. Fields marked * are mandatory.</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-sm font-medium">Student name *</span>
                <input name="studentName" value={form.studentName} onChange={handleChange} className={`mt-1 w-full px-3 py-2 border rounded focus:ring-2 focus:ring-sky-300 ${errors.studentName ? 'border-red-400' : ''}`} />
                {errors.studentName && <div className="text-xs text-red-600 mt-1">{errors.studentName}</div>}
              </label>

              <label className="block">
                <span className="text-sm font-medium">Date of birth</span>
                <input name="dob" type="date" value={form.dob} onChange={handleChange} className="mt-1 w-full px-3 py-2 border rounded focus:ring-2 focus:ring-sky-300" />
              </label>

              <label className="block">
                <span className="text-sm font-medium">Gender</span>
                <select name="gender" value={form.gender} onChange={handleChange} className="mt-1 w-full px-3 py-2 border rounded focus:ring-2 focus:ring-sky-300">
                  <option value="">Select</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium">Class applying for *</span>
                <select name="classApplying" value={form.classApplying} onChange={handleChange} className={`mt-1 w-full px-3 py-2 border rounded focus:ring-2 focus:ring-sky-300 ${errors.classApplying ? 'border-red-400' : ''}`}>
                  <option value="">Select class</option>
                  {classes.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.classApplying && <div className="text-xs text-red-600 mt-1">{errors.classApplying}</div>}
              </label>

              <label className="block">
                <span className="text-sm font-medium">Previous school</span>
                <input name="previousSchool" value={form.previousSchool} onChange={handleChange} className="mt-1 w-full px-3 py-2 border rounded" />
              </label>

              <label className="block">
                <span className="text-sm font-medium">Parent / guardian name *</span>
                <input name="parentName" value={form.parentName} onChange={handleChange} className={`mt-1 w-full px-3 py-2 border rounded focus:ring-2 focus:ring-sky-300 ${errors.parentName ? 'border-red-400' : ''}`} />
                {errors.parentName && <div className="text-xs text-red-600 mt-1">{errors.parentName}</div>}
              </label>

              <label className="block">
                <span className="text-sm font-medium">Phone *</span>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="e.g. +919876543210" className={`mt-1 w-full px-3 py-2 border rounded focus:ring-2 focus:ring-sky-300 ${errors.phone ? 'border-red-400' : ''}`} />
                {errors.phone && <div className="text-xs text-red-600 mt-1">{errors.phone}</div>}
              </label>

              <label className="block">
                <span className="text-sm font-medium">Email</span>
                <input name="email" value={form.email} onChange={handleChange} className={`mt-1 w-full px-3 py-2 border rounded focus:ring-2 focus:ring-sky-300 ${errors.email ? 'border-red-400' : ''}`} />
                {errors.email && <div className="text-xs text-red-600 mt-1">{errors.email}</div>}
              </label>

              <label className="block md:col-span-2">
                <span className="text-sm font-medium">Address</span>
                <textarea name="address" value={form.address} onChange={handleChange} rows={3} className="mt-1 w-full px-3 py-2 border rounded focus:ring-2 focus:ring-sky-300" />
              </label>
            </div>

            {/* Uploads */}
            <div className="mt-6">
              <h3 className="font-semibold">Uploads (optional)</h3>
              <p className="text-sm text-gray-600">Upload a recent photo and supporting documents (PDF/JPG). Files are previews only — integrate a backend to persist uploads.</p>

              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium">Student photo</label>
                  <input type="file" accept="image/*" onChange={handlePhoto} className="mt-1" />
                  {photo && (
                    <div className="mt-2">
                      <img src={photo.url} alt={photo.name} className="h-24 w-24 object-cover rounded" />
                      <div className="text-xs mt-1">{photo.name}</div>
                    </div>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium">Other documents (birth cert, previous TC)</label>
                  <input type="file" accept="image/*,.pdf" multiple onChange={handleDocs} className="mt-1" />

                  {docs.length > 0 && (
                    <ul className="mt-2 space-y-2 text-sm">
                      {docs.map((d, i) => (
                        <li key={d.name + i} className="flex items-center justify-between gap-2 bg-gray-50 p-2 rounded">
                          <div className="truncate">{d.name}</div>
                          <div className="flex items-center gap-2">
                            <a href={d.url} target="_blank" rel="noreferrer" className="text-sky-600 text-xs">Preview</a>
                            <button onClick={() => removeDoc(i)} type="button" className="text-red-600 text-xs">Remove</button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            {/* Required docs visual */}
            <div className="mt-6 bg-slate-50 p-4 rounded">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">Checklist</h4>
                <div className="text-sm text-gray-600">Step 1 of 1</div>
              </div>

              <ul className="mt-3 text-sm space-y-2">
                <li className="flex items-start gap-2">
                  <input type="checkbox" id="ck1" />
                  <label htmlFor="ck1">Birth certificate (original at admission)</label>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" id="ck2" />
                  <label htmlFor="ck2">3 passport-size photos</label>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" id="ck3" />
                  <label htmlFor="ck3">Aadhar / Parent ID</label>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button type="submit" disabled={submitting} className="px-4 py-2 bg-sky-600 text-white rounded-md shadow-sm hover:bg-sky-700 disabled:opacity-60">
                {submitting ? 'Submitting...' : 'Submit application'}
              </button>

              <button type="button" onClick={resetForm} className="px-3 py-2 border rounded-md">Reset</button>

              <div className="text-sm text-gray-600 ml-auto">All fields are secure and private.</div>
            </div>
          </form>
        </div>
      </div>

      {/* Success modal */}
      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full text-center">
            <h3 className="text-lg font-semibold">Application received</h3>
            <p className="mt-2 text-sm text-gray-700">Thank you — we have received your application. Our admissions team will contact you within 2 working days.</p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button onClick={() => { setSuccess(false); resetForm(); }} className="px-4 py-2 bg-sky-600 text-white rounded">Done</button>
              <button onClick={() => setSuccess(false)} className="px-3 py-2 border rounded">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
