import { videoReels } from "../assets/dummy/Data";
import { ArrowRight, CustomFacebookIcon, Play } from "../assets/icons/Icons";

export const VideoReelsSection = () => (
    <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-4xl font-extrabold text-gray-800">Latest Video Reels</h2>
                <div className="flex space-x-3">
                    <button className="p-3 rounded-full bg-gray-100 text-red-500 hover:bg-gray-200 transition">
                        <ArrowRight className="w-5 h-5 transform rotate-180" />
                    </button>
                    <button className="p-3 rounded-full bg-gray-100 text-red-500 hover:bg-gray-200 transition">
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="flex space-x-6 overflow-x-scroll pb-4 scrollbar-hide">
                {videoReels.map((reel) => (
                    <div key={reel.id} className="flex-shrink-0 w-64">
                        <div className="relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer"
                             style={{ background: 'linear-gradient(135deg, #ff8c42, #ff4d7e)' }}>
                            <img
                                src={reel.image}
                                alt={`Video Reel ${reel.id}`}
                                className="w-full h-96 object-cover opacity-90 group-hover:opacity-100 transition duration-300"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="p-4 rounded-full bg-white bg-opacity-80 group-hover:bg-opacity-100 transition duration-300">
                                    <Play className="w-6 h-6 text-red-500" />
                                </div>
                            </div>
                            <div className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-800 flex items-center">
                                <CustomFacebookIcon className="w-4 h-4 mr-1 text-blue-600" />
                                {reel.source}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        {/* Custom scrollbar class for Tailwind CSS utility */}
        <style>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none; /* IE and Edge */
            scrollbar-width: none; /* Firefox */
          }
        `}</style>
    </section>
);