import { useLocation } from "react-router-dom"
import { images } from "../data"

export default function ImagePage(){
    const location = useLocation()
    const {image} = location.state
    const src = images.find(item => item.id === images).url;
    const alt="";
    return(
        <>
            <img src={src} alt={alt} />
        </>
    )
}