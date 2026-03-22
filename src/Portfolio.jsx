import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 to-black text-white p-6">

      {/* HEADER */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold">Ayaan</h1>
        <p className="text-gray-400 mt-2">Full Stack Developer</p>
      </div>

      {/* ABOUT */}
      <div className="max-w-4xl mx-auto bg-white/5 p-6 rounded-xl mb-6">
        <h2 className="text-2xl font-semibold mb-2">About Me</h2>
        <p className="text-gray-300">
          I am a passionate full-stack developer skilled in building modern web applications using React, Node.js, and databases. I enjoy solving real-world problems and building scalable products.
        </p>
      </div>

      {/* SKILLS */}
      <div className="max-w-4xl mx-auto bg-white/5 p-6 rounded-xl mb-6">
        <h2 className="text-2xl font-semibold mb-2">Skills</h2>
        <p className="text-gray-300">
          HTML, CSS, JavaScript, Python, React.js, Node.js, Express, MongoDB, Supabase, Tailwind CSS
        </p>
      </div>

      {/* PROJECTS */}
      <div className="max-w-4xl mx-auto bg-white/5 p-6 rounded-xl mb-6">
        <h2 className="text-2xl font-semibold mb-4">Projects</h2>

        <div className="mb-4">
          <h3 className="text-xl font-semibold">Golf Charity Platform</h3>
          <p className="text-gray-400">
            Full-stack app with authentication, score tracking, draw system, and charity integration.
          </p>
          <a
            href="YOUR_LIVE_LINK"
            target="_blank"
            className="text-green-400 underline"
          >
            View Project
          </a>
        </div>

        <div>
          <h3 className="text-xl font-semibold">MERN CRUD App</h3>
          <p className="text-gray-400">
            CRUD application built using MongoDB, Express, React, and Node.js.
          </p>
          <p className="text-yellow-400">
            Live deployment in progress
          </p>
        </div>
      </div>

      {/* CONTACT */}
      <div className="max-w-4xl mx-auto bg-white/5 p-6 rounded-xl text-center">
        <h2 className="text-2xl font-semibold mb-2">Contact</h2>
        <p className="text-gray-400">Email: ayyanshakeel899@gmail.com</p>
      </div>

    </div>
  );
}