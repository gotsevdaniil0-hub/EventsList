import { redirect, useParams } from "react-router-dom"
import EventItem from "../components/EventItem"
import { useRouteLoaderData } from "react-router-dom"
import { json } from "react-router-dom"
export default function EventDetailPage({title}){
    // const {id}=useParams()
    const data = useRouteLoaderData('event-detail')
    return(
        <EventItem event={data.event}/>
    )
}

export async function loader({request, params}){
    const id = params.id
    const response = await fetch('http://localhost:8080/events/'+id)
    if (!response.ok){
        throw json({message: 'Could not fetch details for selected event.'},
            {status: 500}
        )
    } else {
       const data = await response.json()
      return data 
       console.log("data"+ data)
    }
    
}

export async function action({params, request}){
    const id = params.id
    console.log('1. Начало action, id:', id)
    
    const response = await fetch('http://localhost:8080/events/' + id, {
        method: request.method,
    })
    console.log('2. Response получен:', response.status, response.ok)
    
    if (!response.ok){
        console.log('3. Ошибка! Будет throw')
        throw json({message: 'Could not delete event.'}, {status: 500})
    }
    
    console.log('4. Успех, возвращаем null')
    return null
}