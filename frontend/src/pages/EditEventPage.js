import { useParams } from "react-router-dom"
import EventForm from "../components/EventForm"
import { useRouteLoaderData } from "react-router-dom"

export default function EditEventPage(){
    // const data = useLoaderData()
    // const event = data.event
    const {id} = useParams()
    const data = useRouteLoaderData('event-detail')
    return(
        <EventForm event={data.event} method="patch"/>
    )
}