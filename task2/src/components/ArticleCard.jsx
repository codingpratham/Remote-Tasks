import { ArrowRight, Music, User } from "../assets/icons/Icons";

export const ArticleCard = ({ title, date, author, category, image }) => (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 group overflow-hidden">
        <div className="relative h-48 overflow-hidden">
            <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute top-0 left-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-br-lg">
                {date}
            </div>
        </div>
        <div className="p-5">
            <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                <div className="flex items-center"><User className="w-4 h-4 mr-1" /> {author}</div>
                <div className="flex items-center"><Music className="w-4 h-4 mr-1" /> {category}</div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-red-500 transition-colors">{title}</h3>
            <a href="#" className="flex items-center text-red-500 font-semibold text-sm">
                Read More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
        </div>
    </div>
);