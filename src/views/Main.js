import { useData, t } from "../store";
import MainTourCard from "../components/MainTourCard";
import MainContactItem from "../components/MainContactItem";
import style from "./Main.module.css";

export default function Main() {
    const { main, lang, tours, contacts, tourTranslations } = useData();

    const phoneSvg = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"></path></svg>";
    const emailSvg = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\"><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"></rect><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"></path></svg>";
    const addressSvg = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>";

    const tourList = (tours) => tours.content.map(tour =>
        <MainTourCard key={tour.id} id={tour.id} cover_url={tour.cover_url} title={t(`tour${tour.id}.title`, tourTranslations)} description={t(`tour${tour.id}.description`, tourTranslations)} duration={(tour.duration) ? t(`tour${tour.id}.duration`, tourTranslations) : null} visitors={(tour.visitors) ? t(`tour${tour.id}.visitors`, tourTranslations) : null} more={main.tours.more} />

    )

    return (
        main ?
            <div>
                <section className={`flex flex-col center ${style.mainSection}`}>
                    <div className={`flex flex-col center ${style.mainContainer}`}>
                        <h2 className={style.mainTitle}>{main.main.title}</h2>
                        <p className={style.mainDescription}>{main.main.description}</p>
                        <a className={style.mainAction} href="#tours">{main.main.action}</a>
                    </div>
                </section>
                <section className={`flex flex-col center ${style.toursSection}`}>
                    <div id="tours" className={`flex flex-col center ${style.toursContainer}`}>
                        <h2 className={style.toursTitle}>{main.tours.title}</h2>
                        {tours ? <ul className={`flex center ${style.toursList}`}>{tourList(tours)}</ul> : null}
                    </div>
                </section>
                <section className={`flex flex-col center ${style.aboutSection}`}>
                    <div id="about" className={`flex flex-col center ${style.aboutContainer}`}>
                        <h2 className={style.aboutTitle}>{main.about.title}</h2>
                        <div className={style.aboutPanel}>
                            <p className={style.aboutDescription}>{main.about.description}</p>
                        </div>
                    </div>
                </section>
                <section className={`flex flex-col center ${style.contactsSection}`}>
                    <div id="contacts" className={`flex flex-col center ${style.contactsContainer}`} >
                        <h2 className={style.contactsTitle}>{main.contacts.title}</h2>
                        {contacts ? <div className={`flex center ${style.contactsList}`}>
                            <MainContactItem icon={phoneSvg} name={main.contacts.phone} value={contacts.content.phone[0]} />
                            <MainContactItem icon={emailSvg} name={main.contacts.email} value={contacts.content.email[0]} />
                            <MainContactItem icon={addressSvg} name={main.contacts.address} value={
                                contacts.content.translations[lang][contacts.content.address[0]]
                            } />
                        </div> : null}
                    </div>
                </section>
            </div> : null
    )
}