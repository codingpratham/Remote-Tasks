import { Heart } from "../assets/icons/Icons";

export const HeroSection = () => (
    <div id="home" className="relative pt-12 md:pt-20 lg:pt-24 pb-16 overflow-hidden min-h-[80vh] flex items-center"
        style={{ background: 'linear-gradient(135deg, #f0b0ff, #ffb0e0, #ffc9a8)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left Content */}
            <div>
                {/* Mock Social Like Bubbles */}
                <div className="absolute top-1/4 left-0 -translate-x-1/2 hidden md:block">
                    <div className="bg-white p-2 rounded-lg shadow-xl mb-4 transform -rotate-6">
                        <div className="flex items-center space-x-2">
                            <img src="https://placehold.co/30x30/fecaca/9ca3af?text=B" alt="Bryan" className="rounded-full" />
                            <span className="text-xs font-semibold">Bryan has liked</span>
                            <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                        </div>
                    </div>
                </div>

                <h2 className="text-6xl md:text-7xl font-extrabold text-gray-800 leading-tight mb-6">
                    I'm Linda Susan <br />
                    <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(90deg, #ff8c42, #ff4d7e)' }}>
                        Beauty & Lifestyle
                    </span>
                    <br />
                    Influencer
                </h2>

                <div className="flex space-x-4 mb-8">
                    <button className="px-6 py-3 rounded-full font-semibold text-white transition duration-300"
                        style={{ background: 'linear-gradient(90deg, #ff8c42, #ff4d7e)' }}>
                        About Me
                    </button>
                    <button className="px-6 py-3 rounded-full font-semibold text-gray-800 border border-gray-800 hover:bg-white transition duration-300">
                        Contact Me
                    </button>
                </div>

                {/* Mock Follower Count */}
                <div className="absolute top-1/2 right-1/4 transform translate-x-1/2 -translate-y-1/2 hidden lg:block">
                    <div className="w-24 h-24 rounded-full bg-white bg-opacity-70 flex flex-col items-center justify-center p-2 shadow-xl border-4 border-white">
                        <p className="text-xl font-bold text-red-500">74K</p>
                        <p className="text-xs text-gray-600">Followers</p>
                    </div>
                </div>
            </div>

            {/* Right Image */}
            <div className="relative flex justify-center lg:justify-end">
                <img
                    src="https://placehold.co/400x500/fecaca/9ca3af?text=Linda+Susan"
                    alt="Linda Susan"
                    className="w-full max-w-sm md:max-w-md lg:max-w-lg h-auto rounded-xl shadow-2xl"
                />
            </div>
        </div>
        {/* Mock Wave/Pattern */}
        <div className="absolute bottom-0 left-0 w-full h-1/4 bg-white opacity-50 skew-y-1"></div>
    </div>
);