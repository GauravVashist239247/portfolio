import { useState } from "react";
import socketImg from "../public/socketImg.png"
import jobPortalImg from "../public/jobPortal.png"
import productImg from "../public/productMgmt.png"
import ms4 from "../public/4ms.png"
import ms700 from "../public/700ms.png"
import faridabadGoldImg from "../public/faridabadGold.png"
// import socketImg from "/resume.pdf"

function App() {
  const [darkMode, setDarkMode] = useState(true);


  const skills = [
    "Node.js",
    "Express.js",
    "MongoDB",
    "React.js",
    "JavaScript",
    "JWT Authentication",
    "REST APIs",
    "Socket.IO",
    "Git",
    "GitHub",
    // "Bootstrap",
    // "Tailwind CSS",
    "Redis",
    // "Tailwind CSS",


  ];

  const projects = [
    {
      img: faridabadGoldImg,
      title: "Faridabad Gold Buyers — Client Website",
      link: "https://faridabadgoldbuyers.com",
      description:
        "Designed and developed a business website for a local gold buying client, delivered as a freelance project.",
    },
    {
      img: socketImg,
      title: "Backend System with REST & WebSockets",
      link: "https://astro-d67d.onrender.com/",
      description:
        "Built a RESTful backend using Node.js, Express.js, MongoDB, JWT Authentication and Socket.IO.",
    },
    {
      img: jobPortalImg,
      title: "Job Portal Backend System",
      link: "https://job-portal-backend-yecq.onrender.com/",
      description:
        "Developed backend APIs for job seekers and recruiters with authentication and MongoDB integration.",
    },
    {
      img: productImg,
      title: "Product & Order Management Backend",
      link: "https://ecom-41u7.onrender.com",
      description:
        "Created scalable e-commerce backend with products, carts, orders and JWT security.",
    },
  ];


  const optimizes = [
    {
      img: ms700,
      title: "Before Optimize",
    },
    {
      img: ms4,
      title: "After Optimize",
    },
  ]

  const bgColor = darkMode ? "bg-gray-950" : "bg-gray-100";
  const textColor = darkMode ? "text-white" : "text-black";
  const cardColor = darkMode ? "bg-gray-900" : "bg-white";

  return (
    <div className={`${bgColor} ${textColor} min-h-screen transition-all duration-500`}>

      {/* Navbar */}
      <nav className={`${cardColor} shadow-lg sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold text-blue-500">
            Gaurav Vashist
          </h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-24 text-center">
        <h1 className="text-6xl font-bold mb-4">
          Gaurav Vashist
        </h1>

        <p className="text-2xl text-gray-400">
          Backend Developer | MERN Stack Developer
        </p>

        <p className="max-w-4xl mx-auto mt-8 text-lg leading-8">
          Detail-oriented BCA student with hands-on experience in backend
          development and MERN stack applications. Skilled in Node.js,
          Express.js, MongoDB, JavaScript , and React.js with strong knowledge
          of RESTful API development.
        </p>

        <div className="flex justify-center gap-4 mt-10 flex-wrap">
          <a
            href="https://github.com/GauravVashist239247"
            target="_blank"
            rel="noreferrer"
            className="bg-gray-700 px-6 py-3 rounded-lg text-white"
          >
            💻 GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/gaurav-vashist-3b1719321"
            target="_blank"
            rel="noreferrer"
            className="bg-blue-600 px-6 py-3 rounded-lg text-white"
          >
            🔗 LinkedIn
          </a>

          <a
            href="/resume.pdf"
            download
            className="bg-green-600 px-6 py-3 rounded-lg text-white"
          >
            ⬇️ Resume
          </a>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-6">

          <div className={`${cardColor} p-6 rounded-xl shadow`}>
            <h3 className="text-xl font-bold">📞 Phone</h3>
            <p className="mt-3">+91 9310295057</p>
          </div>

          <div className={`${cardColor} p-6 rounded-xl shadow`}>
            <h3 className="text-xl font-bold">📧 Email</h3>
            <p className="mt-3">gvashist1010@gmail.com</p>
          </div>

          <div className={`${cardColor} p-6 rounded-xl shadow`}>
            <h3 className="text-xl font-bold">📍 Location</h3>
            <p className="mt-3">New Delhi - 110043</p>
          </div>

        </div>
      </section>

      {/* Skills */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold mb-8 text-center">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-4 gap-5">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`${cardColor} p-5 rounded-xl shadow hover:scale-105 transition`}
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold mb-10 text-center">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`${cardColor} rounded-xl shadow-lg overflow-hidden`}
            >
              <div className="h-48 bg-gray-300 flex items-center justify-center text-black">
                {project.img ? (
                  <img
                    src={project.img}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-semibold">🌐 Live Site</span>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4">
                  {project.description}
                </p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-5 text-blue-500 font-semibold"
                >
                  Live Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* optimising */}


      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">
          Redis Performance Optimization
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {optimizes.map((optimize, index) => (
            <div
              key={index}
              className={`${cardColor} rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition duration-300`}
            >
              <div className="p-5 border-b border-gray-700">
                <h3 className="text-2xl font-bold text-center">
                  {optimize.title}
                </h3>
              </div>

              <div className="p-4">
                <img
                  src={optimize.img}
                  alt={optimize.title}
                  className="w-full rounded-xl object-cover"
                />
              </div>
            </div>
          ))}

        </div>

        <div className={`${cardColor} mt-10 p-6 rounded-2xl shadow-xl`}>
          <h3 className="text-2xl font-bold mb-4">
            Optimization Result 🚀
          </h3>

          <p className="text-lg leading-8">
            Improved API response time from
            <span className="text-red-500 font-bold"> 700ms </span>
            to
            <span className="text-green-500 font-bold"> 4ms </span>
            by implementing Redis caching. Reduced database queries,
            improved scalability, and significantly enhanced user experience.
          </p>
        </div>
      </section>

      {/* Education */}
      <section className="max-w-6xl mx-auto px-6 py-16" >
        <h2 className="text-4xl font-bold mb-8 text-center">
          Education
        </h2>

        <div className={`${cardColor} p-8 rounded-xl shadow`}>
          <h3 className="text-2xl font-bold">
            Bachelor of Computer Applications (BCA)
          </h3>

          <p className="mt-3">
            St. Andrew's Institute of Technology and Management
          </p>

          <p>Maharshi Dayanand University</p>

          <p>2023 - 2026</p>
        </div>
      </section >

      {/* Footer */}
      <footer className={`${cardColor} text-center py -8 mt-10`}>
        <p>
          © 2026 Gaurav Vashist | Backend Developer Portfolio
        </p>
      </footer >

    </div >
  );
}

export default App;