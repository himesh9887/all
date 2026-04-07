import React, { useState } from "react";

// Contact page for SPS — City School
// Save as: src/pages/Contact.jsx
// Frontend-only demo: contact form does console.log and shows a success message.

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // simple validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      alert("Please enter your name, email and message.");
      return;
    }
    setSending(true);
    // simulate send
    await new Promise((r) => setTimeout(r, 800));
    console.log("Contact form submitted:", form);
    setSending(false);
    setSent(true);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  }

  return (
    <div className="pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: contact card */}
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-bold">Get in touch</h2>
            <p className="mt-2 text-sm text-gray-600">We’re here to answer questions about admissions, fees, campus tours and more.</p>

            <div className="mt-4 text-sm text-gray-700 space-y-3">
              <div>
                <div className="font-semibold">Address</div>
                <div className="text-sm text-gray-600">Main Road, Your City, 123456</div>
              </div>

              <div>
                <div className="font-semibold">Phone</div>
                <a className="text-sky-600" href="tel:+919876543210">+91 98765 43210</a>
              </div>

              <div>
                <div className="font-semibold">Email</div>
                <a className="text-sky-600" href="mailto:school.city.example@gmail.com">school.city.example@gmail.com</a>
              </div>

              <div>
                <div className="font-semibold">Office hours</div>
                <div className="text-sm text-gray-600">Mon–Fri: 8:00 AM – 3:30 PM</div>
              </div>
            </div>

            <div className="mt-6">
              <a href="/admissions" className="inline-flex items-center px-4 py-2 bg-sky-600 text-white rounded-md">Apply Now</a>
            </div>
          </div>

          {/* Right: form + map */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold">Send us a message</h3>
              <p className="mt-2 text-sm text-gray-600">Use this form for general enquiries. We’ll get back to you within 2 working days.</p>

              <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <input name="name" value={form.name} onChange={handleChange} placeholder="Your name *" className="px-3 py-2 border rounded md:col-span-1" />
                <input name="email" value={form.email} onChange={handleChange} placeholder="Your email *" className="px-3 py-2 border rounded md:col-span-1" />
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="px-3 py-2 border rounded md:col-span-1" />
                <input name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" className="px-3 py-2 border rounded md:col-span-1" />

                <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Message *" className="px-3 py-2 border rounded md:col-span-2" />

                <div className="md:col-span-2 flex items-center gap-3">
                  <button type="submit" disabled={sending} className="inline-flex items-center px-4 py-2 bg-sky-600 text-white rounded-md shadow disabled:opacity-60">
                    {sending ? "Sending..." : "Send Message"}
                  </button>

                  <button type="button" onClick={() => setForm({ name: "", email: "", phone: "", subject: "", message: "" })} className="px-3 py-2 border rounded">Reset</button>
                </div>

                {sent && (
                  <div className="md:col-span-2 bg-emerald-50 border border-emerald-100 text-emerald-800 px-3 py-2 rounded">
                    Thanks — your message has been received. We will contact you soon.
                  </div>
                )}
              </form>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold">Visit the campus</h3>
              <p className="mt-2 text-sm text-gray-600">Find us on the map below or request a campus tour using the contact form.</p>

              {/* Map placeholder - replace with your Google Maps embed or iframe */}
              <div className="mt-4 w-full h-64 rounded overflow-hidden border">
                <iframe
                  title="School location"
                  className="w-full h-full"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093745!2d144.95373531531605!3d-37.81627974202179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f0f1c9bd%3A0x5045675218ce6e0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold">Frequently asked</h3>
              <div className="mt-3 space-y-3 text-sm text-gray-600">
                <div>
                  <div className="font-semibold">How do I apply?</div>
                  <div>Use the Apply Now button or visit the Admissions page to fill the application form.</div>
                </div>

                <div>
                  <div className="font-semibold">When are admissions open?</div>
                  <div>Admissions for the next session are listed on the Admissions page and homepage banner.</div>
                </div>

                <div>
                  <div className="font-semibold">Can I schedule a campus tour?</div>
                  <div>Yes — fill the contact form and mention "Campus tour" in the subject. We'll call to confirm.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
