import toast from "react-hot-toast";
import { useState } from "react";

const NewsLetter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success("Subscribed to weekly grocery deals!");
      setEmail("");
    }
  };

  return (
    <section className="my-16 rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 px-6 py-12 md:py-14 text-center text-white shadow-xl">
      <div className="max-w-2xl mx-auto flex flex-col items-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-300 mb-2">
          Weekly Fresh Deals
        </span>
        <h2 className="md:text-4xl text-2xl font-bold">Never Miss a Deal!</h2>
        <p className="md:text-base text-sm text-emerald-100/80 mt-2 pb-7">
          Subscribe to get the latest offers, fresh arrivals, and exclusive
          grocery discounts delivered to your inbox.
        </p>
        <form
          onSubmit={handleSubscribe}
          className="flex items-center justify-between max-w-xl w-full md:h-13 h-12 bg-white rounded-xl p-1 shadow-lg"
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="outline-none w-full px-4 text-gray-800 text-sm bg-transparent"
            type="email"
            placeholder="Enter your email address"
            required
          />
          <button
            type="submit"
            className="md:px-8 px-5 h-full text-white font-semibold text-sm bg-emerald-600 hover:bg-emerald-500 transition-all cursor-pointer rounded-lg shrink-0"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default NewsLetter;
