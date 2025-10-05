import { Play } from "../assets/icons/Icons";

export const PremiumVideoCard = ({ title, price, views, time, image }) => (
    <div className="relative flex-shrink-0 w-64 md:w-full">
        <div className="bg-white rounded-2xl overflow-hidden shadow-xl group cursor-pointer h-[350px] relative"
             style={{ background: 'linear-gradient(135deg, #f43f5e, #ff8c42)' }}>
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-90 transition duration-300"
            />
            <div className="absolute top-4 right-4 bg-white p-1 rounded-full shadow-md">
                <span className="text-xs font-bold text-gray-800">W</span> {/* Crown icon placeholder */}
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-4 rounded-full bg-white bg-opacity-90 transition duration-300 group-hover:scale-110">
                    <Play className="w-6 h-6 text-red-500" />
                </div>
            </div>
            <div className="absolute bottom-0 inset-x-0 p-4 bg-black bg-opacity-50 text-white backdrop-blur-sm">
                <p className="text-xl font-bold mb-1">{price}</p>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-xs text-gray-300 mt-1">{views} | {time}</p>
            </div>
        </div>
    </div>
);