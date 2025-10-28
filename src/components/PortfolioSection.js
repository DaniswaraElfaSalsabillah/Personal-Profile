import React from 'react';
import project1 from '../assets/images/project1.png';
import project2 from '../assets/images/project2.png';
import project3 from '../assets/images/project3.png';

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-gray-50 py-16 px-6 md:px-20 text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-10">Portofolio</h2>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
        <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4">
          <img src={project1} alt="Dashboard Web App" className="rounded-xl mb-4 w-full" />
          <h3 className="font-semibold text-gray-800 text-lg">Handle Social Media</h3>
          <p className="text-gray-500 text-sm mt-1">Manage Tiktok Accounts</p>
        </div>

        <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4">
          <img src={project2} alt="Mobile App Landing" className="rounded-xl mb-4 w-full" />
          <h3 className="font-semibold text-gray-800 text-lg">Content Creator</h3>
          <p className="text-gray-500 text-sm mt-1">Create Active Content</p>
        </div>

        <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4">
          <img src={project3} alt="Motion Graphic" className="rounded-xl mb-4 w-full" />
          <h3 className="font-semibold text-gray-800 text-lg">Brand Collaboration</h3>
          <p className="text-gray-500 text-sm mt-1">Collaboration with Any Brand</p>
        </div>
      </div>

      <button className="mt-10 bg-gradient-to-r from-amber-700 to-orange-500 text-white px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition">
        See More Projects
      </button>
    </section>
  );
}
