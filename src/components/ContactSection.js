import React from "react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-r from-amber-50 to-orange-200 py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-10"
    >
      {/* Kiri: Info Kontak */}
      <div className="md:w-1/2 text-center md:text-left">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Contact Me</h2>
        <p className="text-white-600 mb-6">
          Interested in working together or have a question? Let’s connect and
          create something amazing!🩷
        </p>

        <div className="space-y-3 text-gray-700">
          <p>
            📧 Email:{" "}
            <a
              href="mailto:daniswaraelfasalsabillah@gmail.com"
              className="text-amber-700 font-medium hover:underline"
            >
              daniswaraelfasalsabillah@gmail.com
            </a>
          </p>
          <p> 💌 Instagram  <a
              href="https://www.instagram.com/daniswaraelfs?igsh=MXN2YWVhaTNuZDI1cw=="
              className="text-amber-700 font-medium hover:underline"
            >
              @daniswaraelfs
            </a> </p>
        </div>

        <div className="mt-6 flex space-x-4 justify-center md:justify-start">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="text-amber-800 hover:text-orange-600 text-2xl transition"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="text-amber-800 hover:text-orange-600 text-2xl transition"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="text-amber-800 hover:text-orange-600 text-2xl transition"
          >
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>

      {/* Kanan: Form */}
      <div className="md:w-1/2 bg-white p-8 rounded-2xl shadow-md">
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
          />
          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-800 to-orange-500 text-white font-semibold py-3 rounded-lg hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
