"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-gray-900 text-white">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-gray-900/70 backdrop-blur-md shadow-md z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          {/* Monogram Logo */}
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            MC
          </h1>
          <ul className="flex gap-6 text-gray-200 font-medium">
            <li><a href="#home" className="hover:text-blue-400">Home</a></li>
            <li><a href="#about" className="hover:text-blue-400">About</a></li>
            <li><a href="#services" className="hover:text-blue-400">Services</a></li>
            <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center relative bg-[url('https://source.unsplash.com/1600x900/?office,technology')] bg-cover bg-center"
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-6xl font-extrabold mb-4 text-white drop-shadow-lg">
            My Company
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Innovative solutions, modern technology, and creative strategies to help your business grow 🚀
          </p>
          <a
            href="#services"
            className="mt-6 inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            Explore Services
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 text-center container mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-6"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          About Us
        </motion.h2>
        <p className="mb-10 text-gray-300 max-w-2xl mx-auto">
          We are a team of professionals passionate about delivering cutting-edge digital solutions.  
          Our mission is to blend creativity with technology to empower businesses worldwide.
        </p>
        <motion.img
          src="https://source.unsplash.com/1200x600/?team,business"
          alt="About Team"
          className="rounded-xl shadow-2xl mx-auto hover:scale-105 transition-transform"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Web Development", desc: "Modern, fast, and scalable websites." },
            { title: "App Development", desc: "Cross-platform mobile applications." },
            { title: "Digital Marketing", desc: "Boost your brand with SEO & ads." },
          ].map((service, i) => (
            <motion.div
              key={i}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg hover:shadow-blue-500/50 hover:scale-105 transition-transform"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <h3 className="text-2xl font-semibold text-blue-400 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-200">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-blue-900 to-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
        <p className="mb-8 text-gray-300">We would love to hear from you! Drop us a message.</p>
        <motion.form
          className="max-w-lg mx-auto bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg space-y-4"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-blue-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-blue-400"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-blue-400"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
          >
            Send Message
          </button>
        </motion.form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 text-center p-4">
        © {new Date().getFullYear()} My Company | Designed with ❤️ using Next.js & Tailwind
      </footer>
    </div>
  );
}
