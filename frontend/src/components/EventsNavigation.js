import classes from './EventsNavigation.module.css';
import { Link } from 'react-router-dom';

function EventsNavigation() {
  return (
    <header className={classes.header}>
      <nav>
        <ul className={classes.list}>
          <li>
            {/* <a href="/events">All Events</a> */}
            <Link to ="/events">All Event</Link>
          </li>
          <li>
            {/* <a href="/events/new">New Event</a> */}
            <Link to ="/events/new">New Event</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default EventsNavigation;
