import { ArrowRight } from "../assets/icons/Icons";

export const ServiceTabContent = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-10 p-6 rounded-xl bg-white shadow-xl">
        {/* Left Image */}
        <div className="rounded-xl overflow-hidden h-96">
            <img
                src="https://placehold.co/600x400/9ca3af/ffffff?text=Business+Collaboration"
                alt="Business collaboration"
                className="w-full h-full object-cover"
            />
        </div>

        {/* Right Content */}
        <div>
            <h4 className="text-2xl font-bold text-gray-800 mb-4">Strategy Development</h4>
            <p className="text-gray-600 mb-6 text-sm">
                consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl.
                Donec eget fermentum libero, ac aliquet lectus.
            </p>
            <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-3 text-red-500 flex-shrink-0" />Unlimited influencer search</li>
                <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-3 text-red-500 flex-shrink-0" />Unlimited direct messages with freelancer.</li>
                <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-3 text-red-500 flex-shrink-0" />Unlimited requests for with celebrities.</li>
                <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-3 text-red-500 flex-shrink-0" />Unlimited project tracking</li>
                <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-3 text-red-500 flex-shrink-0" />Unlimited Campaign monitoring.</li>
                <li className="flex items-center"><ArrowRight className="w-4 h-4 mr-3 text-red-500 flex-shrink-0" />Goal Setting Begin by clearly defining</li>
            </ul>
        </div>
    </div>
);