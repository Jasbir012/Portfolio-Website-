import { motion, useReducedMotion } from "framer-motion";

function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="min-h-screen flex items-center bg-gray-900 text-white px-6 pt-28 pb-16">
      <div className="w-full max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-blue-400 mb-4 text-sm font-medium">Villach, Austria · Open to part-time tech roles</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Hi, I’m <span className="text-blue-400">Jasbir Singh.</span>
          </h1>
          <h2 className="mt-5 text-xl sm:text-2xl font-medium text-gray-200">
            Master's student in Artificial Intelligence &amp; Cybersecurity
          </h2>
          <p className="text-gray-300 mt-5 mb-8 text-lg leading-relaxed max-w-xl">
            I enjoy building things with code. Right now, I'm working on Python projects, learning machine learning and exploring cybersecurity. I still like making games in my free time.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="px-5 py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 transition-colors">View my work</a>
            <a href="#contact" className="px-5 py-3 border border-blue-400 rounded-lg hover:bg-blue-400 hover:text-gray-900 transition-colors">Contact me</a>
          </div>
        </motion.div>
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.15 }} className="rounded-2xl border border-gray-700 bg-gray-800 shadow-xl overflow-hidden">
          <div className="flex gap-2 items-center px-5 py-4 border-b border-gray-700">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
            <span className="text-gray-400 text-xs ml-2 font-mono">about_me.py</span>
          </div>
          <div className="p-5 sm:p-8 text-sm sm:text-base font-mono leading-loose break-words">
            <div className="text-gray-400"># A little about me</div>
            <div><span className="text-purple-300">name</span> = <span className="text-green-300">"Jasbir Singh"</span></div>
            <div><span className="text-purple-300">university</span> = <span className="text-green-300">"University of Klagenfurt"</span></div>
            <div><span className="text-purple-300">interests</span> = [</div>
            <div className="pl-4 text-green-300">"AI", "Cybersecurity",</div>
            <div className="pl-4 text-green-300">"Programming", "Game Dev"</div>
            <div>]</div>
            <div className="mt-4"><span className="text-purple-300">currently_building</span> = <span className="text-green-300">"30 Days of Python"</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
