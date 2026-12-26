function ProjectCard({ title, description, image, icon, category, tags, github, githubLabel = "GitHub", demo }) {
  return (
    <article className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-400 transition-colors flex flex-col">
      {image ? (
        <img src={image} alt={title + " project screenshot"} loading="lazy" className="w-full h-44 object-contain bg-gray-900" />
      ) : (
        <div className="w-full h-44 flex items-center justify-center bg-gradient-to-br from-gray-900 to-blue-900/50" aria-hidden="true">
          <i className={`fa-solid ${icon} text-5xl text-blue-300`} />
        </div>
      )}
      <div className="p-5 flex flex-col flex-grow">
        <p className="text-xs font-medium text-blue-300 mb-2">{category}</p>
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-gray-300 leading-relaxed flex-grow text-sm">{description}</p>
        <ul className="flex flex-wrap gap-2 mt-4">
          {tags.map((tag) => <li key={tag} className="text-xs text-gray-200 bg-gray-700 px-2 py-1 rounded">{tag}</li>)}
        </ul>
        {(github || demo) && (
          <div className="mt-5 flex flex-wrap gap-3">
            {github && <a href={github} target="_blank" rel="noopener noreferrer" aria-label={githubLabel + " – " + title} className="px-4 py-2 text-sm bg-gray-700 rounded-lg border border-gray-600 hover:border-blue-400 transition-colors">{githubLabel} ↗</a>}
            {demo && <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={"Demo – " + title} className="px-4 py-2 text-sm bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">Demo ↗</a>}
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
