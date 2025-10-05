import { CheckCircle, Play } from "../assets/icons/Icons";

export const AboutSection = () => (
    <section id="about" className="py-20 bg-[#1c1c1c] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white relative">
                <h2 className="text-4xl font-extrabold mb-6">
                    I'm a Social Media influencer & digital <br />
                    content creator
                </h2>
                <p className="text-gray-400 mb-8 max-w-lg">
                    consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl.
                    Donec eget fermentum libero, ac aliquet lectus.
                </p>
                <ul className="space-y-4 mb-10 text-gray-300">
                    <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 mr-3 text-red-500 mt-1 flex-shrink-0" />
                        <span className="text-lg">Web design demo Delightful Visualization</span>
                    </li>
                    <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 mr-3 text-red-500 mt-1 flex-shrink-0" />
                        <span className="text-lg">Aliquam pharetra tortor, quos nec eu, vis detraxit periculis</span>
                    </li>
                    <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 mr-3 text-red-500 mt-1 flex-shrink-0" />
                        <span className="text-lg">Software Makes Your Profit Double If You Scale Properly.</span>
                    </li>
                </ul>
                <button className="px-8 py-3 rounded-full font-semibold border-2 border-[#ff4d7e] text-white transition duration-300 hover:bg-[#ff4d7e]">
                    Contact Me
                </button>
            </div>

            {/* Right Image */}
            <div className="relative h-96 lg:h-[500px] flex justify-center lg:justify-end">
                {/* Curved shape overlay */}
                <div className="absolute inset-0 bg-[#333] rounded-[50%_40%_50%_50%_/_70%_50%_30%_50%] transform -rotate-12 translate-x-1/4 opacity-10"></div>
                <div className="absolute inset-0 bg-white rounded-[50%_40%_50%_50%_/_70%_50%_30%_50%] transform rotate-6 opacity-[0.03]"></div>

                {/* Main image with curved mask */}
                <div className="w-full h-full relative z-10 clip-path-curve-right"
                    style={{
                        clipPath: 'polygon(0 0, 100% 0%, 100% 100%, 20% 100%, 0% 80%)', // Simplified curve effect
                    }}>
                    <img
                        src="https://placehold.co/600x600/6b7280/ffffff?text=Creator+at+Work"
                        alt="Content Creator"
                        className="w-full h-full object-cover rounded-2xl"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="p-6 rounded-full bg-white bg-opacity-90 transition duration-300 hover:scale-110">
                            <Play className="w-8 h-8 text-red-500" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);