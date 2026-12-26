import ProjectCard from "../Components/ProjectCard";

const projects = [
  {
    title: "Titanic exploratory data analysis",
    description: "My first project in the 30 Days of Python challenge. I explored the Titanic dataset, checked missing values and looked at how different passenger characteristics related to survival.",
    category: "Python · Data analysis",
    tags: ["pandas", "EDA", "Data cleaning"],
    icon: "fa-chart-column",
    github: "https://github.com/Jasbir012",
    githubLabel: "My GitHub",
  },
  {
    title: "Employee data preprocessing",
    description: "I cleaned a messy employee dataset and built a preprocessing pipeline to handle missing values, standardise numerical features and encode categorical data.",
    category: "Python · Machine learning prep",
    tags: ["pandas", "NumPy", "scikit-learn"],
    icon: "fa-table",
    github: "https://github.com/Jasbir012",
    githubLabel: "My GitHub",
  },
  {
    title: "Luna-AI",
    description: "A command-line chatbot I built to experiment with conversational AI and make a simple digital companion.",
    category: "Python",
    tags: ["Chatbot", "CLI"],
    image: "assets/Luna AI.gif",
    github: "https://github.com/Jasbir012/Luna-AI-",
  },
  {
    title: "Expense Tracker",
    description: "A small tool I made to record personal expenses, view spending and store the data locally using SQLite.",
    category: "Python · Automation",
    tags: ["Python", "SQLite"],
    image: "assets/Expense Tracker.png",
    github: "https://github.com/Jasbir012/Expenses-Tracker-",
  },
  {
    title: "Task Tracker",
    description: "I wanted a to-do list that felt more like a game. This project turns daily tasks into quests and rewards progress with achievements.",
    category: "Personal project",
    tags: ["Productivity", "Gamification"],
    image: "assets/UserTasks.png",
    github: "https://github.com/Jasbir012/Task-Tracker",
    demo: "https://nightmare1n.itch.io/tracker",
  },
  {
    title: "Farming RPG",
    description: "A small farming game project where I explored Unity and C# while working on gameplay mechanics.",
    category: "Game development",
    tags: ["Unity", "C#"],
    icon: "fa-seedling",
  },
  {
    title: "Action RPG prototype",
    description: "An earlier game development project where I experimented with action RPG ideas and gameplay.",
    category: "Game development",
    tags: ["Game prototype"],
    image: "assets/ActionRPg.png",
  },
  {
    title: "Portfolio website",
    description: "This website brings my projects and studies together in one place. I built it with React and Tailwind CSS and keep updating it as I learn.",
    category: "Web development",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    image: "assets/portfolio.png",
    github: "https://github.com/Jasbir012/Portfolio-Website-",
  },
];

function Projects() {
  return (
    <section id="projects" className="bg-gray-900 text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-blue-400 mb-4">My projects</h2>
        <p className="text-gray-300 max-w-2xl mb-10 leading-relaxed">
          I'm currently doing a 30 Days of Python challenge to build a project every day. These are some of my recent projects, along with a few older things I've built.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
        </div>
        <a href="https://github.com/Jasbir012" target="_blank" rel="noopener noreferrer" className="inline-flex mt-10 gap-2 items-center text-blue-300 hover:text-blue-200 font-semibold">
          <i className="fa-brands fa-github" aria-hidden="true" /> More projects on GitHub →
        </a>
      </div>
    </section>
  );
}

export default Projects;
