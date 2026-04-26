import { Link } from "react-router";
import style from "./MainTourCard.module.css";

export default function MainTourCard({
    id, title, description, duration, visitors, cover_url, more
}) {
    const fallbackImage = "/images/default/fallback_armenia.jpg"

    return (
        <li className={style.container}>
            <img src={(cover_url !== undefined && cover_url !== null) ? cover_url : fallbackImage} style={{ maxWidth: "150px" }} alt="tour" />
            <h3>{title}</h3>
            <p>{description}</p>
            {duration || visitors ? <div>
                {duration ? <p>{duration}</p> : null}
                {visitors ? <p>{visitors}</p> : null}
            </div> : null}
            <Link to={`/tours/${id}`}>{more}</Link>
        </li>
    )
}