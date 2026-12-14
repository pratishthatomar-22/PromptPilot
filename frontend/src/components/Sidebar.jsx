
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
    Home,
    Sparkles,
    History,
    Bookmark,
    Library,
    CreditCard,
    Settings,
    LogOut,
    ChartNoAxesCombined,
    Menu,
    X,
    CircleHelp,
    ChevronUp
} from "lucide-react";

const menuItems = [
    { name: "Dashboard", path: "/", icon: Home },
    { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
    { name: "AI Tools", path: "/tools", icon: Sparkles },
    { name: "History", path: "/history", icon: History },
    { name: "Saved Results", path: "/saved", icon: Bookmark },
    { name: "Prompt Library", path: "/prompts", icon: Library },
    { name: "Subscription", path: "/subscription", icon: CreditCard },
    { name: "Settings", path: "/settings", icon: Settings },
];

const Sidebar = () => {

    const navigate = useNavigate();

    const [isOpen, setIsOpen] = useState(false);
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

    const user = JSON.parse(localStorage.getItem("user") || "null");

    // Generate initials
    const initials = user?.name
        ? user.name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()
        : "U";

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("user");

        setIsProfileMenuOpen(false);
        setIsOpen(false);

        navigate("/login", { replace: true });
    };

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed top-4 left-4 z-[60] lg:hidden p-2 rounded-lg bg-[#252538] text-white"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="app-sidebar"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Overlay */}
            {isOpen && (
                <button
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                    aria-label="Close sidebar"
                />
            )}

            {/* Sidebar */}
            <aside
                id="app-sidebar"
                className={`
                    fixed inset-y-0 left-0 z-50
                    w-64 h-screen min-h-0 shrink-0
                    bg-[#151522] text-white p-5
                    flex flex-col overflow-hidden
                    transition-transform duration-300 select-none
                    lg:sticky lg:top-0 lg:self-start
                    lg:translate-x-0 lg:z-auto
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                `}
            >

                {/* Logo */}
                <h1 className="text-2xl font-bold mb-8 text-violet-400 shrink-0 select-none">
                    ✨ PromptPilot
                </h1>

                {/* Navigation */}
                <nav className="flex flex-col gap-2 flex-1 min-h-0 overflow-y-auto pr-1">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                end={item.path === "/"}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 p-3 rounded-lg
                                    transition shrink-0 ${isActive
                                        ? "bg-violet-600 text-white"
                                        : "text-gray-400 hover:bg-[#252538] hover:text-white"
                                    }`
                                }
                            >
                                <Icon size={20} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Account Section */}
                <div
                    className="relative shrink-0 mt-3 pt-3 border-t border-gray-800"
                    onMouseEnter={() => setIsProfileMenuOpen(true)}
                    onMouseLeave={() => setIsProfileMenuOpen(false)}
                >

                    {/* Popup Menu with Hover Bridge */}
                    {isProfileMenuOpen && (
                        <div className="absolute bottom-full left-0 w-full pb-2 z-[70]">

                            <div className="bg-[#252538] border border-gray-700 rounded-xl shadow-xl p-2">

                                {/* Help & Support */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsProfileMenuOpen(false);
                                        setIsOpen(false);
                                        navigate("/help");
                                    }}
                                    className="w-full flex items-center gap-3 p-3 rounded-lg text-gray-300 hover:bg-[#35354A] hover:text-white transition"
                                >
                                    <CircleHelp size={19} />
                                    <span className="text-sm">Help & Support</span>
                                </button>

                                {/* Logout */}
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 p-3 rounded-lg text-red-400 hover:bg-red-500/10 transition"
                                >
                                    <LogOut size={19} />
                                    <span className="text-sm">Log out</span>
                                </button>

                            </div>
                        </div>
                    )}

                    {/* User Profile */}
                    <button
                        type="button"
                        onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                        aria-expanded={isProfileMenuOpen}
                        className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-[#252538] transition cursor-pointer"
                    >

                        {/* Avatar */}
                        <div className="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center text-white font-semibold text-sm shrink-0">
                            {initials}
                        </div>

                        {/* User Details */}
                        <div className="flex-1 text-left min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                                {user?.name || "User"}
                            </p>

                            <p className="text-xs text-gray-400">
                                Free Plan
                            </p>
                        </div>

                        <ChevronUp
                            size={18}
                            className={`text-gray-400 transition-transform duration-200 ${
                                isProfileMenuOpen ? "rotate-180" : ""
                            }`}
                        />

                    </button>

                </div>

            </aside>
        </>
    );
};

export default Sidebar;
