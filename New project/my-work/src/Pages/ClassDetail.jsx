import React from "react";
import { useParams } from "react-router-dom";

const classData = {
  "class-1": {
    title: "Class 1",
    desc: "Foundation stage with focus on alphabets, numbers, drawing, and basic life skills.",
    subjects: ["English", "Hindi", "Mathematics", "EVS", "Art & Craft"],
    image: "/class1.jpg",
  },
  "class-2": {
    title: "Class 2",
    desc: "Enhancing reading, writing, and basic arithmetic. Introduction to environmental awareness.",
    subjects: ["English", "Hindi", "Mathematics", "EVS", "Moral Science"],
    image: "/class2.jpg",
  },
  "class-3": {
    title: "Class 3",
    desc: "Strengthening grammar, vocabulary, and problem-solving skills. Early science concepts introduced.",
    subjects: ["English", "Hindi", "Mathematics", "Science", "Social Science"],
    image: "/class3.jpg",
  },
  // ...aise hi Class 4 se Class 10 tak ka data add karna hai
  "class-10": {
    title: "Class 10",
    desc: "Board exam preparation with strong emphasis on academics and career guidance.",
    subjects: [
      "English",
      "Hindi",
      "Mathematics",
      "Science",
      "Social Science",
      "Computer Applications",
    ],
    image: "/class10.jpg",
  },
};

const ClassDetail = () => {
  const { id } = useParams(); // URL se class id pick karega
  const cls = classData[id];

  if (!cls) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-red-600">
          Class not found 😢
        </h2>
        <a href="/classes" className="text-[#22C55E] underline mt-4 block">
          Back to Classes
        </a>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section
        className="text-center py-20 px-6 text-white"
        style={{
          backgroundColor: "blue",
          backgroundImage: `url('${cls.image}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
          {cls.title} - Sarvodaya Public School
        </h1>
      </section>

      {/* Details Section */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-[#166534] mb-4">{cls.title}</h2>
        <p className="text-gray-600 mb-6">{cls.desc}</p>

        <h3 className="text-2xl font-semibold text-[#22C55E] mb-3">
          Subjects Offered:
        </h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          {cls.subjects.map((subj, idx) => (
            <li key={idx}>{subj}</li>
          ))}
        </ul>

        <div className="mt-10">
          <a
            href="/classes"
            className="bg-[#22C55E] text-white px-6 py-3 rounded-lg shadow hover:bg-green-500"
          >
            ← Back to Classes
          </a>
        </div>
      </section>
    </div>
  );
};

export default ClassDetail;
