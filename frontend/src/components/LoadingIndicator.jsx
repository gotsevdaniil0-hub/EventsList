// components/GlobalLoadingIndicator.jsx
import { useNavigation } from "react-router-dom"
import classes from "./LoadingIndicator.module.css"

export default function GlobalLoadingIndicator() {
    const navigation = useNavigation()
    const isLoading = navigation.state === 'loading'
    
    if (!isLoading) return null
    
    return (
        <div className={classes.overlay}> {/* используем classes */}
            <div className={classes.spinner}></div>
            <p className={classes.text}>Загрузка...</p>
        </div>
    )
}