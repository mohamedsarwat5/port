
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      <motion.div initial={{x:-50,opacity:0}} animate={{x:0,opacity:1}} transition={{duration:0.6}}>
        <h2 className="text-5xl font-bold mb-6">
          I'm <span className="text-primary">Your Name</span>
        </h2>
        <p className="opacity-80 mb-6">
          High-converting, performance-optimized React applications for serious clients.
        </p>
        <button className="px-8 py-4 rounded-2xl bg-primary text-white hover:scale-110 transition">
          Hire Me
        </button>
      </motion.div>

      <motion.div initial={{x:50,opacity:0}} animate={{x:0,opacity:1}} transition={{duration:0.6}} 
        className="bg-card p-10 rounded-3xl shadow-xl">
        <h3 className="text-xl font-semibold mb-4">Expertise</h3>
        <ul className="space-y-2 opacity-80">
          <li>✔ React + Vite Architecture</li>
          <li>✔ Clean Scalable Code</li>
          <li>✔ Performance Optimization</li>
          <li>✔ SEO Ready Structure</li>
        </ul>
      </motion.div>
    </div>
  );
}
