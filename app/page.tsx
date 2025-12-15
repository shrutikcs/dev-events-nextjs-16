import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import { events } from "@/lib/constants";


const page = () => {
  return (
    <section>
      <h1 className="text-center">
        Never Miss an Opportunity <br /> To Expand Your Network!
      </h1>
      <p className="text-center mt-5">
        Where you can find the best resources for your next startup!
      </p>
      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
