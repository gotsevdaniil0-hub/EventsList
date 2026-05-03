import { useLoaderData, json } from 'react-router-dom';

import EventsList from '../components/EventsList';
function EventsPage() {
  const data = useLoaderData()
  console.log("data" + data)
    if (!data) {
    return <p>Loading events...</p>
  }
    if (data.isError){
      return <p>{data.message}</p>
    }
  const events = data.events
    return (
    <>
      <EventsList events={events} />
    </>
  );
}

export default EventsPage;

 export async function loader(){
        const response = await fetch('http://localhost:8080/events')
        
        if(!response.ok){
            // return { isError: true, message: `Ошибка ${response.status}:${response.statusText}` }
            // throw new Response(JSON.stringify({message: "Could not fetch events"}), {status: 500})
            throw json({message: "Could not fetch events"} , {status: 500})
        }
        
        const data = await response.json()
        return { events: data.events }
}