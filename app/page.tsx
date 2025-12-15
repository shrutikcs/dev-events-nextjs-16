import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";

const events = [
  { image:"/images/event1.jpg", title: "Event 1"},
  { image:"/images/event2.jpg", title: "Event 2"},
  { image:"/images/event3.jpg", title: "Event 3"},
  { image:"/images/event4.jpg", title: "Event 4"},
  { image:"/images/event5.jpg", title: "Event 5"},
]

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
              <EventCard {...event}/>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
