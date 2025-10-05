import { footerCategories } from "../assets/dummy/Data";
import { Play } from "../assets/icons/Icons";

export const Footer = () => (
    <footer className="bg-black text-white">
        {/* Newsletter Signup Section */}
        <div className="relative overflow-hidden" style={{ background: 'linear-gradient(90deg, #ff4d7e, #ff8c42)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center mb-6 md:mb-0">
                    <Play className="w-6 h-6 text-white mr-2" />
                    <span className="text-2xl font-bold text-white tracking-widest">Influtics</span>
                </div>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full md:w-auto">
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="py-3 px-4 rounded-full text-gray-800 flex-grow"
                    />
                    <button className="py-3 px-8 rounded-full font-semibold text-white transition duration-300 hover:opacity-90"
                        style={{ background: 'linear-gradient(90deg, #ff4d7e, #ff8c42)' }}>
                        Get Newsletter
                    </button>
                </div>
                <div className="flex space-x-4 mt-6 md:mt-0">
                    {['facebook', 'twitter', 'instagram', 'youtube'].map((platform) => (
                        <a key={platform} href="#" className="p-3 rounded-full border-2 border-white transition duration-200 hover:bg-white hover:text-red-500">
                            {/* Placeholder for social icons */}
                            <span className="capitalize">{platform[0]}</span>
                        </a>
                    ))}
                </div>
            </div>
        </div>

        {/* Main Footer Links */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-gray-700 pb-10">
                {/* Get in Touch */}
                <div>
                    <h4 className="text-xl font-bold mb-4">Get in Touch</h4>
                    <p className="text-gray-400 text-lg">contact.me@gmail.com</p>
                </div>
                {/* Browse Categories */}
                <div>
                    <h4 className="text-xl font-bold mb-4">Browse Categories</h4>
                    <div className="grid grid-cols-2 gap-2 text-gray-400">
                        {footerCategories.map((cat) => (
                            <a key={cat} href="#" className="hover:text-[#ff4d7e] transition duration-150 text-sm">
                                {cat}
                            </a>
                        ))}
                    </div>
                </div>
                {/* Instagram Feed */}
                <div>
                    <h4 className="text-xl font-bold mb-4">Instagram feed</h4>
                    <div className="grid grid-cols-4 gap-2">
                        {[1, 2, 3, 4].map((i) => (
                            <img
                                key={i}
                                src={`https://placehold.co/100x100/374151/ffffff?text=Insta+${i}`}
                                alt={`Instagram post ${i}`}
                                className="w-full h-auto object-cover rounded-lg"
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div className="text-center pt-8 text-sm text-gray-500">
                &copy; Copyright {new Date().getFullYear()} Developed by Influtics
            </div>
        </div>
    </footer>
);