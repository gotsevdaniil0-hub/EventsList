import { Outlet, useNavigation } from "react-router-dom"
import MainNavigation from "../components/MainNavigation"
import LoadingIndicator from "../components/LoadingIndicator"
export default function RootLayout(){
  // const navigation = useNavigation()
    return(
      <>
        {/* {navigation.state ==='loading' && <p>Loading...</p>} */}
        <LoadingIndicator/>
        <MainNavigation/>
        <Outlet/>
      </>  
    )
}