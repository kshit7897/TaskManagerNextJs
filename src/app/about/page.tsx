// app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 max-w-2xl w-full text-center">
        {/* Title */}
        <h1 className="text-3xl font-bold text-blue-700 mb-4">
          About Me
        </h1>

        {/* Profile Section */}
        <div className="flex flex-col items-center mb-4">
          <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mb-2">
            <span className="text-xl font-bold text-blue-700">PC</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-800">
            Parikshit Chauhan
          </h2>
          <p className="text-gray-500 text-sm mt-1">Founder & Front-End Developer</p>
        </div>

        {/* About Text */}
        <p className="text-gray-700 text-base leading-relaxed mb-4">
          I am a passionate <span className="font-medium">Front-End React Developer</span> 🚀
          and the founder of this app. I build modern web applications using <span className="font-medium">Next.js</span> and <span className="font-medium">Tailwind CSS</span>.  
          This project is my playground for routing, API integration, and UI components.
        </p>

        {/* Skills */}
        <div className="flex justify-center gap-3 mb-4 flex-wrap text-sm">
          <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">React.js</span>
          <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">Next.js</span>
          <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">Tailwind CSS</span>
          <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">UI/UX</span>
        </div>

        {/* CTA Button */}
        <a
          href="#contact"
          className="inline-block px-5 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition text-sm"
        >
          Connect with me
        </a>
      </div>
    </div>
  );
}
