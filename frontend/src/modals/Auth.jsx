import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { toast } from "react-hot-toast";

const Auth = () => {
  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setShowUserLogin, setUser, axios, navigate } = useAppContext();

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const { data } = await axios.post(`/api/user/${state}`, {
        name,
        email,
        password,
      });
      if (data.success) {
        toast.success(data.message);
        navigate("/");
        setUser(data.user);
        setShowUserLogin(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  return (
    <div
      onClick={() => setShowUserLogin(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs px-4"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-4 w-full max-w-sm rounded-2xl shadow-2xl border border-slate-200 bg-white p-7 sm:p-8 text-[#1E293B]"
      >
        <div className="text-center mb-1">
          <img
            src="/favicon.svg"
            alt="GroNest"
            className="w-10 h-10 mx-auto rounded-xl mb-2"
          />
          <p className="text-2xl font-bold">
            <span className="text-[#16A34A]">GroNest</span>{" "}
            {state === "login" ? "Login" : "Sign Up"}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {state === "login"
              ? "Welcome back! Sign in to continue shopping."
              : "Create your account for fast grocery delivery."}
          </p>
        </div>

        {state === "register" && (
          <div className="w-full">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Full Name
            </label>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="Enter your name"
              className="border border-slate-200 bg-slate-50 rounded-xl w-full px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-[#DCFCE7]"
              type="text"
              required
            />
          </div>
        )}

        <div className="w-full">
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Email Address
          </label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="you@example.com"
            className="border border-slate-200 bg-slate-50 rounded-xl w-full px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-[#DCFCE7]"
            type="email"
            required
          />
        </div>

        <div className="w-full">
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Password
          </label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="••••••••"
            className="border border-slate-200 bg-slate-50 rounded-xl w-full px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-[#DCFCE7]"
            type="password"
            required
          />
        </div>

        <button className="bg-[#16A34A] hover:bg-[#15803d] transition-all text-white font-semibold w-full py-3 rounded-xl cursor-pointer mt-1 shadow-xs">
          {state === "register" ? "Create Account" : "Login"}
        </button>

        <p className="text-xs text-center text-slate-500">
          {state === "register" ? (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setState("login")}
                className="text-[#16A34A] font-semibold cursor-pointer hover:underline"
              >
                Login here
              </span>
            </>
          ) : (
            <>
              New to GroNest?{" "}
              <span
                onClick={() => setState("register")}
                className="text-[#16A34A] font-semibold cursor-pointer hover:underline"
              >
                Create an account
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default Auth;
