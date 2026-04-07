import React, { useState } from "react";

const Booking = () => {
  const [step, setStep] = useState(1);

  return (
    <section className="bg-[#020617] min-h-screen text-white py-24 px-6">

      <div className="max-w-4xl mx-auto bg-[#0F172A] 
      p-10 rounded-3xl shadow-2xl">

        {/* HEADING */}
        <h1 className="text-4xl font-bold text-center mb-10">
          Table <span className="text-blue-400">Booking</span>
        </h1>

        {/* STEP 1 - FORM */}
        {step === 1 && (
          <div className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded bg-[#020617]"
            />

            <input
              type="tel"
              placeholder="Mobile Number"
              className="w-full p-3 rounded bg-[#020617]"
            />

            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="date"
                className="p-3 rounded bg-[#020617]"
              />

              <input
                type="time"
                className="p-3 rounded bg-[#020617]"
              />
            </div>

            <select className="w-full p-3 rounded bg-[#020617]">
              <option>Guests</option>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4+</option>
            </select>

            <button
              onClick={() => setStep(2)}
              className="w-full bg-blue-600 
              py-3 rounded font-semibold 
              hover:bg-blue-700"
            >
              Proceed to Payment
            </button>
          </div>
        )}

        {/* STEP 2 - PAYMENT */}
        {step === 2 && (
          <div className="space-y-8">

            <h2 className="text-2xl font-semibold text-center">
              Online Payment
            </h2>

            {/* PAYMENT OPTIONS */}
            <div className="grid sm:grid-cols-2 gap-6">

              <div className="border border-white/20 
              p-5 rounded-xl">
                <h3 className="font-semibold mb-3">
                  UPI
                </h3>
                <input
                  type="text"
                  placeholder="yourname@upi"
                  className="w-full p-3 rounded bg-[#020617]"
                />
              </div>

              <div className="border border-white/20 
              p-5 rounded-xl">
                <h3 className="font-semibold mb-3">
                  Card Payment
                </h3>

                <input
                  type="text"
                  placeholder="Card Number"
                  className="w-full p-3 rounded bg-[#020617] mb-3"
                />

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="p-3 rounded bg-[#020617]"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    className="p-3 rounded bg-[#020617]"
                  />
                </div>
              </div>

            </div>

            <button
              onClick={() => setStep(3)}
              className="w-full bg-green-600 
              py-3 rounded font-semibold 
              hover:bg-green-700"
            >
              Pay & Confirm Booking
            </button>

            <button
              onClick={() => setStep(1)}
              className="w-full border border-white 
              py-3 rounded"
            >
              Back
            </button>
          </div>
        )}

        {/* STEP 3 - SUCCESS */}
        {step === 3 && (
          <div className="text-center space-y-6">

            <h2 className="text-3xl font-bold text-green-400">
              🎉 Booking Confirmed!
            </h2>

            <p className="text-gray-400">
              Your table has been successfully booked.
            </p>

            <button
              onClick={() => setStep(1)}
              className="bg-blue-600 
              px-8 py-3 rounded"
            >
              Book Another Table
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default Booking;
