
import { motion } from "framer-motion";

const data = [
  { title: "Admin Dashboard", desc: "Advanced dashboard UI." },
  { title: "E-commerce UI", desc: "Modern store frontend." },
  { title: "Landing Page", desc: "High converting landing." }
];

export default function Projects() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {data.map((item, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.05 }}
          className="bg-card p-6 rounded-2xl shadow-lg"
        >
          <h3 className="font-semibold mb-2">{item.title}</h3>
          <p className="opacity-70 text-sm">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
