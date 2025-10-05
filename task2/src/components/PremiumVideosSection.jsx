import { premiumVideos } from "../assets/dummy/Data";
import { PremiumVideoCard } from "./PremiumVideoCard";

export const PremiumVideosSection = () => (
    <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-4xl font-extrabold text-gray-800">My Latest Premium Videos</h2>
                <button className="px-6 py-2 rounded-full font-semibold text-sm border-2 border-[#ff4d7e] text-[#ff4d7e] transition duration-300 hover:bg-gray-50">
                    View All Videos
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {premiumVideos.map((video) => (
                    <PremiumVideoCard key={video.id} {...video} />
                ))}
            </div>
        </div>
    </section>
);