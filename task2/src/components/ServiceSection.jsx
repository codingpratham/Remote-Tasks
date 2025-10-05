import { useState } from "react";
import { ServiceTabContent } from "./ServiceTabContent";

export const ServicesSection = () => {
    const tabs = [
        "Brand Collaborations",
        "Empowering Creators",
        "Content Planner",
        "Relevant Content",
        "Social Media Management"
    ];
    const [activeTab, setActiveTab] = useState(tabs[0]);

    return (
        <section className="py-20 bg-[#fff5f8]"> {/* Light pink/white background */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-4xl font-extrabold text-gray-800">What Will I Give You?</h2>
                    <button className="px-6 py-2 rounded-full font-semibold text-sm transition duration-300 text-white"
                        style={{ background: 'linear-gradient(90deg, #ff8c42, #ff4d7e)' }}>
                        View All Services
                    </button>
                </div>

                <div className="lg:flex lg:space-x-8">
                    {/* Tabs Navigation */}
                    <div className="w-full lg:w-1/4 bg-white rounded-xl shadow-lg p-3 flex flex-col space-y-2 mb-6 lg:mb-0">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`text-left text-lg font-semibold py-4 px-4 rounded-lg transition-all duration-200 ${
                                    activeTab === tab
                                        ? 'text-white shadow-md'
                                        : 'text-gray-700 hover:bg-gray-50'
                                }`}
                                style={activeTab === tab ? { background: 'linear-gradient(90deg, #ff8c42, #ff4d7e)' } : {}}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="w-full lg:w-3/4">
                        <ServiceTabContent />
                    </div>
                </div>
            </div>
        </section>
    );
};