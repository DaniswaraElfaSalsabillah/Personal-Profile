import React from 'react';

export default function SkillsSection() {
  const skills = [
    { name: 'Digital Marketing', color: 'bg-amber-400' },
    { name: 'Content Creator', color: 'bg-amber-500' },
    { name: 'Tiktok Affiliate', color: 'bg-amber-600' },
    { name: 'Copywriting and Editing', color: 'bg-amber-700' },
    { name: 'Trend Research', color: 'bg-amber-800' },
    { name: 'Brand Collaboration', color: 'bg-amber-900' },
  ];

  return (
   <section id="skills" className="bg-white py-16 px-6 md:px-20 text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        My Skills
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 justify-items-center">
        {skills.map((skill, index) => (
          <div 
            key={index} 
            className={`text-white ${skill.color} px-4 py-3 rounded-xl shadow-md w-28 text-sm font-semibold hover:scale-105 transform transition duration-300`}
          >
            {skill.name}
          </div>
        ))}
      </div>
    </section>
  );
}
