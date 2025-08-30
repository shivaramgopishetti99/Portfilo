import React from 'react';
import { Code, Brain, Heart } from 'lucide-react';

const ProjectCard = ({ project }) => {
  const getIcon = (title) => {
    switch (title) {
      case 'Pharmaceutical GUI':
        return <Code className="w-6 h-6" />;
      case 'Care Fusion AI':
        return <Brain className="w-6 h-6" />;
      case 'Heart Disease Prediction':
        return <Heart className="w-6 h-6" />;
      default:
        return <Code className="w-6 h-6" />;
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700/50 transition-all duration-300 border border-gray-700 hover:border-blue-400/30">
      <div className="flex items-center mb-4">
        <div className="p-2 rounded-full bg-blue-500/20 text-blue-400 mr-3">
          {getIcon(project.title)}
        </div>
        <h3 className="text-xl font-bold text-white">{project.title}</h3>
      </div>
      <p className="text-gray-300 mb-4">{project.description}</p>
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-400 mb-2">Key Features:</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
          {project.features.map((feature, index) => (
            <li key={index} className="leading-relaxed">
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap gap-2 mt-4">
        {project.tech.map((tech, index) => (
          <span
            key={index}
            className="px-2 py-1 text-xs rounded-full bg-blue-900/30 text-blue-400"
          >
            {tech}
          </span>
        ))}
      </div>
      {project.github && (
        <div className="mt-6">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
          >
            <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.486 2 12.021c0 4.425 2.865 8.177 6.839 9.504.5.093.682-.217.682-.483 0-.237-.009-.866-.013-1.699-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.907-.62.069-.607.069-.607 1.004.071 1.532 1.032 1.532 1.032.892 1.529 2.341 1.087 2.91.832.091-.647.35-1.087.636-1.337-2.221-.253-4.555-1.113-4.555-4.953 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.273.098-2.653 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.748-1.026 2.748-1.026.546 1.38.202 2.4.1 2.653.64.7 1.028 1.595 1.028 2.688 0 3.849-2.337 4.697-4.566 4.946.36.31.679.921.679 1.856 0 1.338-.012 2.417-.012 2.746 0 .268.18.58.688.481C19.14 20.194 22 16.443 22 12.02 22 6.486 17.523 2 12 2z" clipRule="evenodd" />
            </svg>
            View on GitHub
          </a>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
