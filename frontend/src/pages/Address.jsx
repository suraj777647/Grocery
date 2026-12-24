import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Address = () => {
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });
  const { axios, user, navigate } = useContext(AppContext);

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const submitHanlder = async (e) => {
    try {
      e.preventDefault();
      const { data } = await axios.post("/api/address/add", { address });
      if (data.success) {
        toast.success(data.message);
        navigate("/cart");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/cart");
    }
  }, []);

  const inputClass =
    "w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/70 text-sm text-[#1E293B] outline-none focus:bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-[#DCFCE7] transition";

  return (
    <div className="mt-10 pb-16 flex flex-col lg:flex-row gap-8 items-center bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-10">
      <div className="flex-1 w-full">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
          Checkout
        </p>
        <h2 className="text-2xl font-bold text-[#1E293B] mt-0.5 mb-6">
          Add Delivery Address
        </h2>

        <form
          onSubmit={submitHanlder}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              value={address.firstName}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              value={address.lastName}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={address.email}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Street Address
            </label>
            <input
              type="text"
              name="street"
              value={address.street}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              City
            </label>
            <input
              type="text"
              name="city"
              value={address.city}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              State
            </label>
            <input
              type="text"
              name="state"
              value={address.state}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Zip Code
            </label>
            <input
              type="number"
              name="zipCode"
              value={address.zipCode}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Country
            </label>
            <input
              type="text"
              name="country"
              value={address.country}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Phone Number
            </label>
            <input
              type="number"
              name="phone"
              value={address.phone}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div className="md:col-span-2 mt-2">
            <button
              type="submit"
              className="w-full bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold py-3 rounded-xl shadow-xs cursor-pointer transition"
            >
              Save Address
            </button>
          </div>
        </form>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <img
          src={assets.add_address_image}
          alt="Address Illustration"
          className="w-full max-w-sm rounded-2xl"
        />
      </div>
    </div>
  );
};

export default Address;
