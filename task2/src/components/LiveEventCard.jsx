import { Calendar } from "../assets/icons/Icons";

export const LiveEventCard = ({ platform, title, date, image, buttonText }) => (
    <div className="bg-[#242424] rounded-2xl p-6 shadow-xl flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 mb-8">
        <div className="flex-shrink-0 w-full md:w-1/3 h-56 md:h-auto rounded-xl overflow-hidden">
            <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
        <div className="flex-grow text-white">
            <div className={`inline-flex items-center text-sm font-semibold px-3 py-1 rounded-full mb-3`}
                style={{ backgroundColor: platform === 'Facebook' ? '#1877F2' : '#FF0000', color: 'white' }}>
                {platform} LIVE
            </div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-sm text-gray-400 flex items-center mb-4">
                <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                {date}
            </p>
            <p className="text-gray-400 text-sm mb-6">
                consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Donec eget fermentum libero, ac aliquet lectus.
            </p>
            <button className="px-6 py-3 rounded-full font-semibold text-white transition duration-300 transform hover:scale-105"
                style={{ background: 'linear-gradient(90deg, #ff8c42, #ff4d7e)' }}>
                {buttonText}
            </button>
        </div>
    </div>
);