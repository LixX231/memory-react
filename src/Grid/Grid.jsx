import "./Grid.css"
import Card from "../Card/Card.jsx"

export default function Grid(){
    return(
        <div className="container">
            <Card src = "/img/1.jpg" alt = "Cat 1" />
            <Card src = "/img/2.jpg" alt = "Cat 2" />
            <Card src = "/img/3.jpg" alt = "Cat 3" />
            <Card src = "/img/4.jpg" alt = "Cat 4" />
        </div>
    )
}