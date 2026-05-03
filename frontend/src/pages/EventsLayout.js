import { Outlet } from "react-router-dom"
import MainNavigation from "../components/MainNavigation"
import EventsNavigation from "../components/EventsNavigation"
export default function EventsLayout(){
    return(
      <>
        <EventsNavigation/>
        <Outlet/>
      </>  
    )
}