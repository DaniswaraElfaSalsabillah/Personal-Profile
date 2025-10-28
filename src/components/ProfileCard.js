import React from 'react';
import profile from '../assets/images/profile.png';
; // ganti file nanti atau gunakan placeholder

export default function ProfileCard() {
  return (
    <section className="bg-gradient-to-r from-amber-50 to-orange-200 py-16 px-12 flex flex-col items-center text-center rounded-2xl shadow-md w-full max-w-screen-xl mx-auto mt-10">

      <img 
        src={profile} 
        alt="Foto Profil" 
         className="w-32 h-32 rounded-full mx-auto border-4 border-amber-800 shadow-md object-cover"
          style={{ boxShadow: '0 0 30px rgba(241, 227, 227, 1)' }}
        onError={(e)=>{ e.target.onerror=null; e.target.src='https://via.placeholder.com/128' }}
      />
      <h1 className="mt-4 text-2xl font-semibold text-gray-800">Daniswara Elfa Salsabillah</h1>
      <p className="text-white-500 mt-2">Bisnis Digital</p>
      <p className="text-gray-600 mt-3 text-sm leading-relaxed">
       "The future belongs to those who believe in the beauty of their dreams"
      </p>
     <a
  href="#contact"
  className="mt-4 inline-block bg-gradient-to-r from-amber-500 to-orange-800 text-white px-5 py-2 rounded-lg hover:opacity-90 transition"
>
  Contact Me
</a>


    </section>
  );
}
