import { Link } from "react-router";
import style from "./MainTourCard.module.css";

export default function MainTourCard({
    id, title, description, duration, visitors, cover_url, more
}) {
    const fallbackImage = "/images/default/fallback_armenia.jpg"

    return (
        <Link to={`/tours/${id}`} className={style.container} style={{
            backgroundImage: `url(${(cover_url !== undefined && cover_url !== null) ? cover_url : fallbackImage})`
        }}>
            <div className={style.textPanel}>
                <div className="flex flex-col">
                    <h3 className={style.title}>{title}</h3>
                    <p className={style.description}>{description}</p>
                </div>
                <div>
                    {duration || visitors ? <div className={`flex flex-row ${style.properties}`}>
                        {duration ? <p className={`${style.prop} ${style.duration}`}>{duration}</p> : null}
                        {visitors ? <p className={`${style.prop} ${style.visitors}`}>{visitors}</p> : null}
                    </div> : null}
                    <Link to={`/tours/${id}`} className={style.actionLink}>{more}</Link>
                </div>
            </div>
        </Link >
    )
}