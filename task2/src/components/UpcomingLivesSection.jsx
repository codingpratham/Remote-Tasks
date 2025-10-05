import { liveEvents } from "../assets/dummy/Data";
import { LiveEventCard } from "./LiveEventCard";

export const UpcomingLivesSection = () => (
    <section className="py-20 bg-[#1c1c1c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-extrabold text-center mb-12">My Upcoming Lives</h2>
            {liveEvents.map((event) => (
                <LiveEventCard key={event.id} {...event} />
            ))}
        </div>
    </section> 
);