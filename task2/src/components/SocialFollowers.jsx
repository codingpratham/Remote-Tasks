import { socialData } from "../assets/dummy/Data";

export const SocialFollowers = () => (
    <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {socialData.map((social) => (
                    <div key={social.id} className="flex items-center p-4 bg-white rounded-xl shadow-lg border border-gray-100">
                        <div className={`p-3 rounded-lg ${social.name === 'Tiktok' ? 'bg-white border' : 'bg-white'}`}>
                            <social.icon />
                        </div>
                        <div className="ml-4 flex-grow">
                            <p className="text-lg font-bold text-gray-800">{social.name}</p>
                            <p className="text-sm text-gray-500">{social.followers}</p>
                        </div>
                        <button className={`text-white font-semibold py-1 px-4 rounded-full text-xs transition-opacity hover:opacity-80 ${social.btnBg}`}>
                            {social.btnText || 'Follow Me'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    </section>
);