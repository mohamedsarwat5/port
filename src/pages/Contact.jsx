
export default function Contact() {
  return (
    <div className="max-w-xl space-y-6">
      <h2 className="text-4xl font-bold">Let's Work Together</h2>
      <input className="w-full p-4 rounded-xl bg-card border border-primary/30" placeholder="Your Name" />
      <input className="w-full p-4 rounded-xl bg-card border border-primary/30" placeholder="Email" />
      <textarea className="w-full p-4 rounded-xl bg-card border border-primary/30" rows="5" placeholder="Project Details"></textarea>
      <button className="px-8 py-4 rounded-xl bg-primary text-white hover:scale-105 transition">
        Send Proposal
      </button>
    </div>
  );
}
