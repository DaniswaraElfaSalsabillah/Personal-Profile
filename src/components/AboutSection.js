import React from 'react';
import aboutImg from '../assets/images/about.png'; // pastikan file ada di sini

export default function AboutSection() {
  return (
    <section id="about" className="bg-gray-50 py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* 🖼️ Gambar kiri */}
        <div className="flex-1 flex justify-center">
          <img 
            src={aboutImg} 
            alt="About illustration" 
            className="rounded-2xl shadow-md w-72 h-auto object-cover"
          />
        </div>

        {/* ✍️ Teks kanan tapi rata tengah */}
        <div className="flex-1 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">About Me</h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
            Hello! I’m a passionate content creator and digital marketing enthusiast who loves crafting creative content and managing social media with strategy and heart. I enjoy collaborating with brands as an affiliate partner, building authentic engagement, and creating campaigns that truly connect with audiences. Currently, I’m focusing on mastering digital advertising, storytelling, and social media growth strategies to help brands and creators expand their online impact.
          </p>

          <div className="flex justify-center space-x-4">
            <a 
              href="https://www.instagram.com/squishyxsalee?igsh=MTF0bjRsY3g4ajlncA=="
              target="_blank"
              rel="noreferrer"
              className="text-white bg-amber-800 hover:bg-gray-700 px-6 py-2 rounded-lg font-semibold transition"
            >
              Instagram
            </a>
            <a 
              href="https://www.tiktok.com/@squishyxsalee?_t=ZS-90vn42TkPbN&_r=1"
              target="_blank"
              rel="noreferrer"
              className="text-gray-800 border border-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Tiktok
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
