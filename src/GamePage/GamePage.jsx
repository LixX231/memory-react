import Grid from "../Grid/Grid"
import { Link } from "react-router-dom"

export default function GamePage(){
    return(
        <>
        <Link to="/">На главную</Link>
            <Grid />
        </>
    )
}