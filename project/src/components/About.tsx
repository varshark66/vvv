import React from 'react';
import { Code, Database, Globe, Zap } from 'lucide-react';

const About = () => {
  const skills = [
    { icon: Code, name: 'Frontend Development', desc: 'React, TypeScript, Tailwind CSS' },
    { icon: Database, name: 'Backend Development', desc: 'Node.js, Python, Blockchain' },
    { icon: Globe, name: 'Full Stack Solutions', desc: 'End-to-end application development' },
    { icon: Zap, name: 'Machine Learning', desc: 'Computer Vision, AI Integration' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I'm Varsha, a passionate software developer with expertise in modern web technologies, 
            blockchain development, and machine learning. I love creating innovative solutions 
            that solve real-world problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              <div className="bg-gradient-to-r from-purple-600 to-cyan-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <skill.icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{skill.name}</h3>
              <p className="text-gray-400">{skill.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">My Journey</h3>
            <p className="text-gray-300 leading-relaxed">
              As a Computer Science Engineering student with a passion for emerging technologies, 
              I've developed expertise across multiple domains including blockchain development, 
              computer vision, and modern web applications. My projects showcase innovative 
              approaches to complex problems, from invisible hand gesture recognition to secure 
              blockchain transactions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;