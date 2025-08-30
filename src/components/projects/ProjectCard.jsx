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
    </div>
  );
};

export default ProjectCard;
