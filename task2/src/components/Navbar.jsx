import { navItems } from "../assets/dummy/Data";
import { Play } from "../assets/icons/Icons";

export const Navbar = () => (
    <header className="sticky top-0 z-50 bg-[#1c1c1c] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
                {/* Logo */}
                <div className="flex items-center">
                    <span className="text-xl font-bold text-white tracking-widest flex items-center">
                        <Play className="w-5 h-5 text-[#FF3E73] mr-2" />
                        Influtics
                    </span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-6 text-sm font-medium">
                    {navItems.map((item) => (
                        <a key={item.name} href={item.href} className="text-gray-300 hover:text-white transition duration-150">
                            {item.name}
                        </a>
                    ))}
                </nav>

                {/* Follow Me Button */}
                <a href="#contact" className="px-6 py-2 rounded-full font-semibold text-sm transition duration-300 transform hover:scale-105"
                   style={{ background: 'linear-gradient(90deg, #ff8c42, #ff4d7e)' }}>
                    + Follow Me
                </a>
            </div>
        </div>
    </header>
);