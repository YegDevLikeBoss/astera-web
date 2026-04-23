import { useParams } from "react-router";
import { useData, t } from "../store";

export default function Tours() {
    const { tours, tourTranslations } = useData();
    const fallbackImage = "/images/default/fallback_armenia.jpg"
    let params = useParams();
    let tourId = params.id;
    const tour = tours?.content.find(t => t.id === Number(tourId));

    if (!tours) {
        return <div>Loading...</div>;
    }

    if (!tour) {
        return <div>404 Not found</div>;
    }

    return (
        <div>
            <div>
                <h1>{t(tour.title, tourTranslations)}</h1>
                <p>{t(tour.description, tourTranslations)}</p>
                <div>
                    <img src={(tour.cover_url !== undefined && tour.cover_url !== null) ? tour.cover_url : fallbackImage} style={{ maxWidth: "150px" }} alt="" />
                    <div>
                        <div>
                            {/**icon */}
                            <p>{t(tour.duration, tourTranslations)}</p>
                        </div>
                        <div>
                            {/**icon */}
                            <p>{t(tour.visitors, tourTranslations)}</p>
                        </div>
                    </div>
                </div>
            </div>
            {
                tour.days.map(day =>
                    <div key={day.id}>
                        <img src={(day.cover_url !== undefined && day.cover_url !== null) ? day.cover_url : fallbackImage} style={{ maxWidth: "150px" }} alt="" />
                        <div>
                            <div>
                                <p>{day.id}</p>
                                <h2>{t(day.title, tourTranslations)}</h2>
                            </div>
                            <ul>
                                {
                                    day.plans.map(plan =>
                                        <li>{t(plan, tourTranslations)}</li>
                                    )
                                }
                            </ul>
                            <div>
                                {
                                    day.stops.map(stop =>
                                        <div>
                                            <h3>{t(stop.title, tourTranslations)}</h3>
                                            <ul>
                                                {
                                                    stop.plans.map(stopPlan =>
                                                        <li>{t(stopPlan, tourTranslations)}</li>
                                                    )
                                                }
                                            </ul>
                                        </div>
                                    )
                                }
                            </div>
                            <p>{t(day.end, tourTranslations)}</p>
                        </div>
                    </div>
                )
            }
        </div>
    )
}