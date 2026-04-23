import { useData, t } from "../store";
import MainTourCard from "../components/MainTourCard";
import MainContactItem from "../components/MainContactItem";

export default function Main() {
    const { main, lang, tours, contacts, tourTranslations } = useData();

    const tourList = (tours) => tours.content.map(tour =>
        <li key={tour.id}>
            <MainTourCard id={tour.id} cover_url={tour.cover_url} title={t(`tour${tour.id}.title`, tourTranslations)} description={t(`tour${tour.id}.description`, tourTranslations)} duration={t(`tour${tour.id}.duration`, tourTranslations)} visitors={t(`tour${tour.id}.visitors`, tourTranslations)} more={main.tours.more} />
        </li>
    )

    return (
        main ?
            <div>
                <div>
                    <h2>{main.main.title}</h2>
                    <p>{main.main.description}</p>
                    <a href="#tours">{main.main.action}</a>
                </div>
                <div id="tours">
                    <h2>{main.tours.title}</h2>
                    {tours ? <ul>{tourList(tours)}</ul> : null}
                </div>
                <div id="about">
                    <h2>{main.about.title}</h2>
                    <p>{main.about.description}</p>
                </div>
                <div id="contacts">
                    <h2>{main.contacts.title}</h2>
                    {contacts ? <div>
                        <MainContactItem name={main.contacts.phone} value={contacts.content.phone[0]} />
                        <MainContactItem name={main.contacts.email} value={contacts.content.email[0]} />
                        <MainContactItem name={main.contacts.address} value={
                            contacts.content.translations[lang][contacts.content.address[0]]
                        } />
                    </div> : null}
                </div>
            </div> : null
    )
}