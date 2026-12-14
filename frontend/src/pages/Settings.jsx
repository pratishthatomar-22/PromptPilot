import { useOutletContext } from "react-router-dom";
import { useState } from "react";
import PageHeader from "../components/PageHeader";
import {
  User,
  Bell,
  Palette,
  Shield,
  Save,
} from "lucide-react";

const Settings = () => {
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
const [passwordMessage, setPasswordMessage] = useState("");
const { theme, setTheme } = useOutletContext();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [productUpdates, setProductUpdates] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleProfileSave = (e) => {
    e.preventDefault();

    alert("Profile settings saved successfully!");
  };

  const handlePasswordChange = (e) => {
  e.preventDefault();

  if (!currentPassword || !newPassword) {
    setPasswordMessage("Please fill in both password fields.");

    setTimeout(() => {
      setPasswordMessage("");
    }, 2000);

    return;
  }

  setPasswordMessage("Password updated successfully!");

  setCurrentPassword("");
  setNewPassword("");

  setTimeout(() => {
    setPasswordMessage("");
  }, 1500);
};

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your account and application preferences."
      />

      <div className="space-y-5 sm:space-y-6">

        {/* Profile Settings */}
        <section className="bg-[#1E1E2E] border border-gray-800 rounded-2xl p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-5 sm:mb-6">
            <User className="text-violet-400 shrink-0" size={22} />
            <div className="min-w-0">
              <h2 className="text-white text-base sm:text-lg font-semibold">
                Profile Settings
              </h2>
              <p className="text-gray-400 text-xs sm:text-sm">
                Update your personal information.
              </p>
            </div>
          </div>

          <form onSubmit={handleProfileSave} className="space-y-5">
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#151522] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-violet-500"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#151522] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-violet-500"
                placeholder="Enter your email"
              />
            </div>

            <button
              type="submit"
              className="flex w-full sm:w-auto items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-5 py-2.5 rounded-lg"
            >
              <Save size={17} />
              Save Profile
            </button>
          </form>
        </section>

        {/* Appearance Settings */}
        <section className="bg-[#1E1E2E] border border-gray-800 rounded-2xl p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-5">
            <Palette className="text-violet-400 shrink-0" size={22} />
            <div className="min-w-0">
              <h2 className="text-white text-base sm:text-lg font-semibold">
                Appearance
              </h2>
              <p className="text-gray-400 text-xs sm:text-sm">
                Choose your preferred appearance.
              </p>
            </div>
          </div>

          <div className="flex flex-col xs:flex-row flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`w-full xs:w-auto px-5 py-3 rounded-lg border ${
                theme === "dark"
                  ? "border-violet-500 bg-violet-600/20 text-white"
                  : "border-gray-700 text-gray-400"
              }`}
            >
              Dark Mode
            </button>

            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`w-full xs:w-auto px-5 py-3 rounded-lg border ${
                theme === "light"
                  ? "border-violet-500 bg-violet-600/20 text-white"
                  : "border-gray-700 text-gray-400"
              }`}
            >
              Light Mode
            </button>
          </div>
        </section>

        {/* Notification Settings */}
        <section className="bg-[#1E1E2E] border border-gray-800 rounded-2xl p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-5">
            <Bell className="text-violet-400 shrink-0" size={22} />
            <div className="min-w-0">
              <h2 className="text-white text-base sm:text-lg font-semibold">
                Notifications
              </h2>
              <p className="text-gray-400 text-xs sm:text-sm">
                Manage the notifications you receive.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <label className="flex items-center justify-between gap-3 sm:gap-4 cursor-pointer">
              <div className="min-w-0">
                <p className="text-white text-sm font-medium">
                  Email Notifications
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  Receive important updates through email.
                </p>
              </div>

              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) =>
                  setEmailNotifications(e.target.checked)
                }
                className="w-5 h-5 accent-violet-600 shrink-0"
              />
            </label>

            <div className="border-t border-gray-700"></div>

            <label className="flex items-center justify-between gap-3 sm:gap-4 cursor-pointer">
              <div className="min-w-0">
                <p className="text-white text-sm font-medium">
                  Product Updates
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  Receive news about new features and improvements.
                </p>
              </div>

              <input
                type="checkbox"
                checked={productUpdates}
                onChange={(e) =>
                  setProductUpdates(e.target.checked)
                }
                className="w-5 h-5 accent-violet-600 shrink-0"
              />
            </label>
          </div>
        </section>

        {/* Security Settings */}
        <section className="bg-[#1E1E2E] border border-gray-800 rounded-2xl p-4 sm:p-6">
          <div className="flex items-center gap-3 mb-5 sm:mb-6">
            <Shield className="text-violet-400 shrink-0" size={22} />
            <div className="min-w-0">
              <h2 className="text-white text-base sm:text-lg font-semibold">
                Security
              </h2>
              <p className="text-gray-400 text-xs sm:text-sm">
                Manage your account password.
              </p>
            </div>
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-5">
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Current Password
              </label>

              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full bg-[#151522] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-violet-500"
                placeholder="Enter current password"
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                New Password
              </label>

              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-[#151522] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-violet-500"
                placeholder="Enter new password"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-violet-600 hover:bg-violet-700 text-white px-5 py-2.5 rounded-lg"
            >
              Update Password
            </button>
            {passwordMessage && (
  <p className="text-green-400 text-sm mt-3">
    {passwordMessage}
  </p>
)}
          </form>
        </section>

      </div>
    </div>
  );
};

export default Settings;
