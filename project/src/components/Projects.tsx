import React from 'react';
import { Github, ExternalLink, Eye, Crop, Shield } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Invisible Hand Gestures',
      description: 'Advanced computer vision system for contactless gesture recognition using machine learning algorithms. Features real-time hand tracking and gesture interpretation for intuitive human-computer interaction.',
      icon: Eye,
      technologies: ['Python', 'OpenCV', 'TensorFlow', 'Computer Vision'],
      github: 'https://github.com/varshark66/Invisible-hand-gestures.git',
      gradient: 'from-purple-600 to-pink-600',
      features: ['Real-time gesture detection', 'Machine learning models', 'Contactless interaction']
    },
    {
      title: 'Crop and Fertilizer Recommendation',
      description: 'Smart agricultural solution using data analytics and machine learning to provide personalized crop and fertilizer recommendations based on soil conditions, weather patterns, and regional data.',
      icon: Crop,
      technologies: ['Python', 'Scikit-learn', 'Data Analysis', 'ML Models'],
      github: 'https://github.com/varshark66/Crop-and-Fertilizer-.git',
      gradient: 'from-green-600 to-emerald-600',
      features: ['Soil analysis', 'Weather integration', 'Personalized recommendations']
    },
    {
      title: 'Secured Blockchain Transactions',
      description: 'Robust blockchain-based transaction system ensuring secure, transparent, and tamper-proof financial operations. Built with advanced cryptographic techniques and smart contract integration.',
      icon: Shield,
      technologies: ['Blockchain', 'Smart Contracts', 'Cryptography', 'Web3'],
      github: 'https://github.com/varshark66/transaction-of-money-using-blockchain.git',
      gradient: 'from-cyan-600 to-blue-600',
      features: ['Secure transactions', 'Smart contracts', 'Decentralized system']
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Explore my latest work showcasing innovative solutions in machine learning, 
            blockchain technology, and data science.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden hover:bg-gray-800/70 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl"
            >
              {/* Project Icon Header */}
              <div className={`bg-gradient-to-r ${project.gradient} p-6 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative z-10 flex items-center justify-between">
                  <project.icon className="text-white" size={32} />
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-gray-200 transition-colors duration-200 transform hover:scale-110"
                  >
                    <Github size={24} />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-200">
                  {project.title}
                </h3>
                
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-purple-400 mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="text-gray-400 text-sm flex items-center">
                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-sm border border-gray-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 bg-gradient-to-r ${project.gradient} text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105 w-full justify-center group`}
                >
                  <Github size={18} />
                  View on GitHub
                  <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Interested in collaborating?</h3>
            <p className="text-gray-300 mb-6">
              I'm always open to discussing new opportunities and innovative projects.
            </p>
            <a
              href="mailto:your.email@example.com"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-cyan-700 transition-all duration-200 transform hover:scale-105"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;