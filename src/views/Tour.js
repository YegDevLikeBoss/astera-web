import { useParams } from "react-router";
import { useData, t } from "../store";
import Icon, { } from "../components/Icon";
import style from "./Tour.module.css";

export default function Tours() {
    const { tours, tour, contacts, tourTranslations } = useData();
    const fallbackImage = "/images/default/fallback_armenia.jpg"
    let params = useParams();
    let tourId = params.id;
    const currentTour = tours?.content.find(t => t.id === Number(tourId));

    const calendarIcon = "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2v4\"></path><path d=\"M16 2v4\"></path><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"></rect><path d=\"M3 10h18\"></path></svg>"
    const peopleIcon = "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path></svg>"

    if (!tours) {
        return <div>Loading...</div>;
    }

    if (!currentTour) {
        return <div>404 Not found</div>;
    }

    return (
        <div className={`flex flex-col center`}>
            <section className={`flex flex-col center ${style.mainSection}`}>
                <img src={(currentTour.cover_url !== undefined && currentTour.cover_url !== null) ? currentTour.cover_url : fallbackImage} alt="" />
                <div className={`flex flex-col center ${style.mainOverlay}`}>
                    <div className={`flex flex-col center ${style.mainContainer}`}>
                        <h1 className={style.mainTitle}>{t(currentTour.title, tourTranslations)}</h1>
                        <p className={style.mainDescription}>{t(currentTour.description, tourTranslations)}</p>
                        <div className={`flex center ${style.mainItems}`}>
                            {currentTour.duration ? <div className={`flex flex-row center ${style.mainItem}`}>
                                <Icon variant="square" size="24" iconGrowFactor={1} noPadding={true} icon={calendarIcon}></Icon>
                                <p className={style.mainItemText}>{t(currentTour.duration, tourTranslations)}</p>
                            </div> : null}
                            {currentTour.visitors ? <div className={`flex flex-row center ${style.mainItem}`}>
                                <Icon variant="square" size="24" iconGrowFactor={1} noPadding={true} icon={peopleIcon}></Icon>
                                <p className={style.mainItemText}>{t(currentTour.visitors, tourTranslations)}</p>
                            </div> : null}
                        </div>
                    </div>
                </div>
            </section>
            {
                currentTour.days.map((day, index) => {
                    let even = index % 2 === 0
                    return (<section className={`${style.daySection} ${even ? style.daySectionEven : style.daySectionOdd}`} style={even ? {
                        backgroundImage: `url(${(day.cover_url !== undefined && day.cover_url !== null) ? day.cover_url : fallbackImage})`
                    } : null}>
                        {!even ? < div className={style.imgOverlay}>
                            <div className={style.dayImageOdd}>
                                <img src={(day.cover_url !== undefined && day.cover_url !== null) ? day.cover_url : fallbackImage} alt="" />
                            </div>
                        </div> : null}
                        <div className={`flex flex-col center ${style.dayOverlay} ${even ? style.dayOverlayEven : style.dayOverlayOdd}`}>
                            <div className={`flex flex-col ${style.dayContainer}`}>
                                <div className={`${style.dayTitleBox}`} >
                                    <p className={`flex flex-col center ${style.dayNumber}`}>{index + 1}</p>
                                    <div className={style.dayTitleWrapper}>
                                        <h2 className={`${style.dayTitle} ${even ? style.dayTitleEven : style.dayTitleOdd}`}>{t(day.title, tourTranslations)}</h2>
                                    </div>
                                </div>
                                <ul className={style.dayBegining}>
                                    {
                                        day.plans.map(plan =>
                                            <li className={`${style.dayBeginingItem} ${even ? style.dayBeginingItemEven : style.dayBeginingItemOdd}`}>{t(plan, tourTranslations)}</li>
                                        )
                                    }
                                </ul>
                                <div className={`${style.dayItem} ${even ? style.dayItemEven : style.dayItemOdd}`}>
                                    {
                                        day.stops ? day.stops.map(stop =>
                                            <div className={`${style.daySummary} ${even ? style.daySummaryEven : style.daySummaryOdd}`}>
                                                <h3 className={style.daySummaryTitle}>{t(stop.title, tourTranslations)}</h3>
                                                <ul className={style.daySummaryList}>
                                                    {
                                                        stop.plans.map(stopPlan =>
                                                            <li className={`${style.daySummaryListItem} ${even ? style.daySummaryListItemEven : style.daySummaryListItemOdd}`}>{t(stopPlan, tourTranslations)}</li>
                                                        )
                                                    }
                                                </ul>
                                            </div>
                                        ) : null
                                    }
                                </div>
                                {day.end ? <p className={`${style.dayEnd} ${even ? style.dayEndEven : style.dayEndOdd}`}>{t(day.end, tourTranslations)}</p> : null}
                            </div>
                        </div>
                    </section>)
                }
                )
            }
            <section className={`flex flex-col center ${style.contactSection}`}>
                {tour && contacts ?
                    <div className={`flex flex-col center ${style.contactContainer}`}>
                        <h2 className={style.contactTitle}>{tour.contact.question}</h2>
                        <p className={style.contactDescription}>{tour.contact.message}</p>

                        <div className={`flex center ${style.contactLinks}`}>
                            {contacts.content.phone && contacts.content.phone[0] ? <a className={`${style.contactLink} ${style.contactCallLink}`} href={`tel:${contacts.content.phone[0]}`}>{tour.contact.call}: {contacts.content.phone[0]}</a> : null}
                            {contacts.content.email && contacts.content.email[0] ? <a className={`${style.contactLink} ${style.contactMailLink}`} href={`mailto:${contacts.content.email[0]}`}>{tour.contact.write}: {contacts.content.email[0]}</a> : null}
                        </div>
                    </div> : null
                }
            </section>
        </div >
    )
}