import { useEffect, useRef, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB

const Profile = () => {
  const { user, setUser, setShowUserLogin, axios, navigate } = useAppContext();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [removeImage, setRemoveImage] = useState(false);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  const syncFormWithUser = (u) => {
    setForm({
      name: u?.name || "",
      phone: u?.phone || "",
      dateOfBirth: u?.dateOfBirth || "",
      gender: u?.gender || "",
    });
    setSelectedFile(null);
    setRemoveImage(false);
    setPreviewUrl(
      u?.profileImage
        ? `${import.meta.env.VITE_BACKEND_URL}/images/${u.profileImage}`
        : ""
    );
    setErrors({});
  };

  useEffect(() => {
    if (user) {
      syncFormWithUser(user);
    }
  }, [user]);

  // Cleanup object URL on unmount or file change
  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  if (!user) {
    return (
      <div className="my-16 max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-xs">
        <p className="text-lg font-bold text-[#1E293B]">
          Sign in to view your profile
        </p>
        <p className="text-sm text-slate-500 mt-1">
          Manage your GroNest account details, phone number, and profile photo.
        </p>
        <button
          onClick={() => setShowUserLogin(true)}
          className="mt-5 px-6 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white text-sm font-semibold cursor-pointer transition"
        >
          Login / Sign Up
        </button>
      </div>
    );
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Only JPG, PNG, and WebP images are allowed");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      toast.error("Image size must be less than 2MB");
      return;
    }

    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(file);
    setRemoveImage(false);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl("");
    setRemoveImage(true);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const trimmedName = form.name.trim();
    if (trimmedName.length < 2 || trimmedName.length > 60) {
      newErrors.name = "Full name must be between 2 and 60 characters";
    }
    const trimmedPhone = form.phone.trim();
    if (trimmedPhone !== "") {
      const digitsOnly = trimmedPhone.replace(/[\s-]/g, "");
      if (!/^\+?\d{7,15}$/.test(digitsOnly)) {
        newErrors.phone = "Enter a valid phone number (7–15 digits)";
      }
    }
    if (form.dateOfBirth) {
      const dob = new Date(form.dateOfBirth);
      if (Number.isNaN(dob.getTime()) || dob > new Date()) {
        newErrors.dateOfBirth = "Date of birth cannot be in the future";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name.trim());
      formData.append("phone", form.phone.trim());
      formData.append("dateOfBirth", form.dateOfBirth);
      formData.append("gender", form.gender);
      if (selectedFile) {
        formData.append("profileImage", selectedFile);
      } else if (removeImage) {
        formData.append("removeImage", "true");
      }

      const { data } = await axios.put("/api/user/profile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (data.success) {
        setUser(data.user);
        setEditing(false);
        toast.success(data.message || "Profile updated successfully");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    syncFormWithUser(user);
    setEditing(false);
  };

  const avatarSrc = previewUrl || assets.profile_icon;

  return (
    <div className="mt-8 pb-16 max-w-4xl mx-auto space-y-6">
      {/* Profile Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#DCFCE7] border-2 border-[#16A34A]/30 overflow-hidden flex items-center justify-center shrink-0">
              <img
                src={
                  user.profileImage
                    ? `${import.meta.env.VITE_BACKEND_URL}/images/${user.profileImage}`
                    : assets.profile_icon
                }
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803d]">
                GroNest Member
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B] mt-1">
                {user.name}
              </h1>
              <p className="text-sm text-slate-500">{user.email}</p>
            </div>
          </div>

          {!editing && (
            <button
              onClick={() => setEditing(true)}
              className="px-6 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803d] text-white text-sm font-semibold cursor-pointer shadow-xs transition self-start sm:self-center"
            >
              Edit Profile
            </button>
          )}
        </div>

        {/* Read-only Profile Details Grid */}
        {!editing && (
          <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-sm">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Full Name
              </p>
              <p className="font-semibold text-[#1E293B] mt-1">{user.name}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Email Address
              </p>
              <p className="font-semibold text-[#1E293B] mt-1 truncate">
                {user.email}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Phone Number
              </p>
              <p className="font-semibold text-[#1E293B] mt-1">
                {user.phone || "Not added"}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Date of Birth
              </p>
              <p className="font-semibold text-[#1E293B] mt-1">
                {user.dateOfBirth || "Not added"}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Gender
              </p>
              <p className="font-semibold text-[#1E293B] mt-1">
                {user.gender || "Not specified"}
              </p>
            </div>

            {user.createdAt && (
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/70">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Member Since
                </p>
                <p className="font-semibold text-[#1E293B] mt-1">
                  {new Date(user.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Profile Form */}
      {editing && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 sm:p-8 space-y-6"
        >
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-[#1E293B]">Edit Profile</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Update your personal information and profile picture.
            </p>
          </div>

          {/* Profile Picture Upload */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
            <div className="w-20 h-20 rounded-2xl bg-white border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
              <img
                src={avatarSrc}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#1E293B]">
                Profile Picture (JPG, PNG, WebP • Max 2MB)
              </p>
              <div className="flex flex-wrap gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                  id="profile-image-input"
                />
                <label
                  htmlFor="profile-image-input"
                  className="px-4 py-2 rounded-xl bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#15803d] text-xs font-semibold cursor-pointer transition"
                >
                  {previewUrl ? "Replace Photo" : "Upload Photo"}
                </label>
                {previewUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold cursor-pointer transition"
                  >
                    Remove Image
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Input Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/70 outline-none focus:bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-[#DCFCE7]"
                required
              />
              {errors.name && (
                <p className="text-xs text-red-600 mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Email Address (Read-only)
              </label>
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-100 text-slate-500 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 9876543210"
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/70 outline-none focus:bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-[#DCFCE7]"
              />
              {errors.phone && (
                <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Date of Birth
              </label>
              <input
                type="date"
                value={form.dateOfBirth}
                max={new Date().toISOString().split("T")[0]}
                onChange={(e) =>
                  setForm({ ...form, dateOfBirth: e.target.value })
                }
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/70 outline-none focus:bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-[#DCFCE7]"
              />
              {errors.dateOfBirth && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.dateOfBirth}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Gender
              </label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/70 outline-none focus:bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-[#DCFCE7]"
              >
                <option value="">Select gender...</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-2">
            <button
              type="button"
              disabled={saving}
              onClick={handleCancel}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-[#1E293B] cursor-pointer transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto px-7 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803d] disabled:opacity-60 text-white text-sm font-semibold cursor-pointer shadow-xs transition"
            >
              {saving ? "Saving Changes..." : "Save Changes"}
            </button>
          </div>
        </form>
      )}

      {/* Quick Links */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <p className="text-sm text-slate-600">
          Want to check your recent grocery orders or track a delivery?
        </p>
        <button
          onClick={() => navigate("/my-orders")}
          className="px-5 py-2 rounded-xl bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#15803d] text-xs font-semibold cursor-pointer transition"
        >
          Go to My Orders →
        </button>
      </div>
    </div>
  );
};

export default Profile;
