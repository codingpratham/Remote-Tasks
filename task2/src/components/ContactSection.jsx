export const ContactSection = () => (
    <section id="contact" className="py-20" style={{ background: 'linear-gradient(135deg, #f0b0ff, #ffb0e0, #ffc9a8)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Left Content (Form) */}
                <div className="max-w-xl">
                    <div className="mb-8">
                        <img src="https://placehold.co/80x40/ffffff/fecaca?text=HELLO" alt="Hello sticker" className="mb-4" />
                        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
                            Let's Work Together on your next Project
                        </h2>
                        <p className="text-gray-600 text-sm">
                            consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris.
                        </p>
                    </div>

                    <form className="space-y-4">
                        <div>
                            <input type="text" placeholder="Your Name" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff4d7e] focus:border-[#ff4d7e]" />
                        </div>
                        <div>
                            <input type="email" placeholder="Your Email Address" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff4d7e] focus:border-[#ff4d7e]" />
                        </div>
                        <div>
                            <textarea placeholder="Write Message..." rows="4" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff4d7e] focus:border-[#ff4d7e]"></textarea>
                        </div>
                        <button type="submit" className="px-8 py-3 rounded-full font-semibold text-white transition duration-300 transform hover:scale-105"
                            style={{ background: 'linear-gradient(90deg, #ff8c42, #ff4d7e)' }}>
                            Send Message
                        </button>
                    </form>
                </div>

                {/* Right Image */}
                <div className="relative flex justify-center items-center lg:pt-20">
                    <img
                        src="https://placehold.co/400x500/fecaca/9ca3af?text=Happy+Influencer"
                        alt="Happy Influencer"
                        className="w-full max-w-sm h-auto rounded-xl shadow-2xl lg:absolute lg:bottom-0 lg:right-0 transform lg:translate-y-1/4"
                    />
                </div>
            </div>
            <div className="text-center mt-16 text-gray-700">
                <h3 className="text-2xl font-extrabold">Trusted Partners</h3>
                <div className="flex justify-center space-x-8 mt-6 opacity-60">
                    {/* Partner Logo Placeholders */}
                    <span className="text-lg font-medium">Logo 1</span>
                    <span className="text-lg font-medium">Logo 2</span>
                    <span className="text-lg font-medium">Logo 3</span>
                </div>
            </div>
        </div>
    </section>
);