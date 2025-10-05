import { CustomFacebookIcon, CustomInstagramIcon, CustomTikTokIcon, CustomYouTubeIcon } from "../icons/Icons";

 const navItems = [
    { name: "Home", href: "#home" },
    { name: "About Me", href: "#about" },
    { name: "Streaming Videos", href: "#videos" },
    { name: "Pages", href: "#pages" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
];

 const socialData = [
    { id: 1, name: 'Facebook', followers: '20.5K followers', icon: CustomFacebookIcon, color: 'text-[#1877F2]', btnBg: 'bg-[#1877F2]' },
    { id: 2, name: 'Instagram', followers: '30.8K followers', icon: CustomInstagramIcon, color: 'text-[#E1306C]', btnBg: 'bg-[#E1306C]' },
    { id: 3, name: 'Tiktok', followers: '2.5M followers', icon: CustomTikTokIcon, color: 'text-black', btnBg: 'bg-black' },
    { id: 4, name: 'YouTube', followers: '1.8M Subscribers', icon: CustomYouTubeIcon, color: 'text-[#FF0000]', btnBg: 'bg-[#FF0000]', btnText: 'Subscribe' },
];

 const videoReels = [
    { id: 1, image: 'https://placehold.co/400x600/fecaca/9ca3af?text=Reel+1', source: 'Facebook Reel' },
    { id: 2, image: 'https://placehold.co/400x600/fca5a5/9ca3af?text=Reel+2', source: 'Facebook Reel' },
    { id: 3, image: 'https://placehold.co/400x600/f87171/9ca3af?text=Reel+3', source: 'Facebook Reel' },
    { id: 4, image: 'https://placehold.co/400x600/ef4444/9ca3af?text=Reel+4', source: 'Facebook Reel' },
    { id: 5, image: 'https://placehold.co/400x600/dc2626/9ca3af?text=Reel+5', source: 'Facebook Reel' },
];

 const liveEvents = [
    { id: 1, platform: 'Facebook', type: 'LIVE', title: 'Smiley woman pop party studio medium shot', date: '25 Jan, 2024', image: 'https://placehold.co/300x200/f97316/ffffff?text=FB+Live', buttonText: 'Book Now' },
    { id: 2, platform: 'Youtube', type: 'LIVE', title: 'Smiley woman pop party studio medium shot', date: '25 Jan, 2024', image: 'https://placehold.co/300x200/ef4444/ffffff?text=YT+Live', buttonText: 'Book Now' },
];

 const premiumVideos = [
    { id: 1, title: 'Video 1', price: '$5.00', views: '1.6M views', time: '49 minutes ago', image: 'https://placehold.co/400x600/f43f5e/ffffff?text=Premium+1' },
    { id: 2, title: 'Video 2', price: '$5.00', views: '1.6M views', time: '49 minutes ago', image: 'https://placehold.co/400x600/ec4899/ffffff?text=Premium+2' },
    { id: 3, title: 'Video 3', price: '$5.00', views: '1.6M views', time: '49 minutes ago', image: 'https://placehold.co/400x600/d946ef/ffffff?text=Premium+3' },
    { id: 4, title: 'Video 4', price: '$5.00', views: '1.6M views', time: '49 minutes ago', image: 'https://placehold.co/400x600/a855f7/ffffff?text=Premium+4' },
    // More mock data added for filling the row
    { id: 5, title: 'Video 5', price: '$5.00', views: '1.6M views', time: '49 minutes ago', image: 'https://placehold.co/400x600/8b5cf6/ffffff?text=Premium+5' },
    { id: 6, title: 'Video 6', price: '$5.00', views: '1.6M views', time: '49 minutes ago', image: 'https://placehold.co/400x600/6366f1/ffffff?text=Premium+6' },
];

 const articles = [
    { id: 1, date: '10 JUNE', author: 'By Adrian', category: 'Music', title: 'Many of those Products Offer the Potential', image: 'https://placehold.co/300x200/f59e0b/ffffff?text=Article+1' },
    { id: 2, date: '10 JUNE', author: 'By Adrian', category: 'Music', title: 'Many of those Products Offer the Potential', image: 'https://placehold.co/300x200/10b981/ffffff?text=Article+2' },
    { id: 3, date: '10 JUNE', author: 'By Adrian', category: 'Music', title: 'Many of those Products Offer the Potential', image: 'https://placehold.co/300x200/ef4444/ffffff?text=Article+3' },
];

 const footerCategories = [
    'Music', 'Gaming', 'Art', 'Sports', 'Fashion', 'Photography'
];

export {
    navItems,
    socialData,
    videoReels,
    liveEvents,
    premiumVideos,
    articles,
    footerCategories

}