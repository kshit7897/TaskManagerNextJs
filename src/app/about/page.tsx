// app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-50 p-4">
      <div className="w-full max-w-3xl">
        <div className="backdrop-blur-xl bg-white/70 shadow-xl rounded-3xl p-6 sm:p-10 text-center transition-transform duration-300 hover:scale-[1.02]">

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-700 mb-6">
            About Me
          </h1>

          {/* Profile Section */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center text-white font-bold text-2xl shadow-lg mb-3">
              PC
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
              Parikshit Chauhan
            </h2>
            <p className="text-gray-500 text-sm sm:text-base mt-1">
              Founder & Front-End Developer
            </p>
          </div>

          {/* About Text */}
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
            I am a passionate <span className="font-medium text-blue-700">Front-End React Developer</span> 🚀
            and the founder of this app. I build modern web applications using <span className="font-medium text-blue-700">Next.js</span> and <span className="font-medium text-blue-700">Tailwind CSS</span>.  
            This project is my playground for routing, API integration, and UI components.
          </p>

          {/* Skills */}
          <div className="flex justify-center gap-2 sm:gap-3 mb-6 flex-wrap text-sm">
            {["React.js", "Next.js", "Tailwind CSS", "UI/UX"].map((skill, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-blue-600/10 text-blue-700 rounded-full font-medium hover:bg-blue-600 hover:text-white transition"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href="#contact"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:bg-blue-700 transition text-sm sm:text-base"
          >
            Connect with me
          </a>
        </div>
      </div>
    </div>
  );
}
