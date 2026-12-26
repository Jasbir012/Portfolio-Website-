const skills = [
  { title: "Programming", items: ["Python", "C++", "C#", "JavaScript", "SQL (basic)", "HTML & CSS"] },
  { title: "Data & AI", items: ["pandas", "NumPy", "Exploratory data analysis", "Data cleaning", "Preprocessing", "scikit-learn (learning)"] },
  { title: "Tools & development", items: ["Git", "GitHub", "PyCharm", "VS Code", "React", "Tailwind CSS", "Unity"] },
  { title: "Currently learning", items: ["Machine learning", "Cybersecurity fundamentals", "Data structures & algorithms"] },
];

function About() {
  return (
    <section id="about" className="bg-gray-800 text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-blue-400">About me</h2>
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="text-gray-300 leading-relaxed space-y-4">
            <p>I'm originally from India and now live in Villach, Austria. I'm studying for my master's in Artificial Intelligence and Cybersecurity at the University of Klagenfurt after completing my bachelor's in Computer Applications.</p>
            <p>Most of my current projects are in Python. I'm trying to build something new every day, starting with data analysis and preprocessing, and gradually moving towards machine learning and automation. I find it easier to learn by working on actual problems rather than only reading about them.</p>
            <p>Before starting my master's, I spent a lot of time experimenting with game development in Unity and programming in C++. I'm still interested in game development and like working on small creative projects whenever I have time.</p>
            <p>I'm looking for a part-time tech internship or student job in Villach or Klagenfurt where I can learn from a team and put what I'm studying into practice.</p>
            <div className="pt-4">
              <h3 className="text-white font-semibold mb-2">Languages</h3>
              <p>Hindi (native) · English (C1) · German (A2, improving)</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">Education</h3>
            <div className="border-l-2 border-blue-400 pl-5 space-y-8">
              <div>
                <p className="text-sm text-blue-300 mb-1">Oct 2026 – Present</p>
                <h4 className="text-lg font-semibold">M.Sc. Artificial Intelligence and Cybersecurity</h4>
                <p className="text-gray-300 mt-1">University of Klagenfurt, Austria</p>
              </div>
              <div>
                <p className="text-sm text-blue-300 mb-1">Aug 2022 – Jun 2025</p>
                <h4 className="text-lg font-semibold">Bachelor of Computer Applications</h4>
                <p className="text-gray-300 mt-1">Chandigarh Group of Colleges, Jhanjeri, India</p>
              </div>
            </div>
          </div>
        </div>
        <h3 className="text-2xl font-semibold mt-14 mb-5">Skills &amp; tools</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map(({ title, items }) => (
            <div key={title} className="bg-gray-900/70 border border-gray-700 rounded-xl p-5">
              <h4 className="font-semibold text-blue-300 mb-4">{title}</h4>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => <li key={item} className="bg-gray-700 rounded-md px-2.5 py-1 text-sm text-gray-200">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
