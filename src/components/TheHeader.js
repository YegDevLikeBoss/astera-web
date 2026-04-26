import { Link } from "react-router";
import { useData } from "../store";
import Dropdown from "./Dropdown";
import style from "./TheHeader.module.css";

export default function TheHeader() {
    const { header, contacts, lang, setLang } = useData();
    const langMap = new Map();
    langMap.set('en', { name: 'ENG', icon: "🇬🇧" });
    langMap.set('ru', { name: 'РУС', icon: "🇷🇺" });
    langMap.set('am', { name: 'ՀԱՅ', icon: "🇦🇲" });
    langMap.set('ge', { name: 'ქარ', icon: "🇬🇪" });

    const LanguageButton = function ({
        name, flag
    }) {
        return (
            <div className={`flex flex-row center ${style.languageButtonContent}`}>
                <span>{flag}</span>
                <span>{name}</span>
            </div>
        )
    }

    return (
        <header className={`flex flex-col center ${style.header}`}>
            {header ? <div className={`flex flex-row center flex-justify-space-between ${style.headerContainer}`}>
                <Link to="/" className={style.mainLink}><img className={style.logo} src="/logo192_white.png" alt="ASTERA"></img></Link>
                <div className={`flex flexRow center ${style.headerRight}`}>
                    {contacts ? <div className={`flex flex-col ${style.headerContacts}`}>
                        {contacts.content.phone ? <a href={`tel:${contacts.content.phone[0]}`} className={style.headerContactItem}>{contacts.content.phone[0]}</a> : null}
                        {contacts.content.email ? <a href={`mailto:${contacts.content.email[0]}`} className={style.headerContactItem}>{contacts.content.email[0]}</a> : null}
                    </div> : null}
                    <div>
                        <Dropdown
                            closeOnInsideClick={true}
                            trigger={({ open }) => (
                                < button className={`flex flex-row center ${style.languageButton}`}>
                                    <LanguageButton name={langMap.get(lang)["icon"]} flag={langMap.get(lang)["name"]} />
                                    <span>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className={`transition-transform ${open ? "rotate-180" : null}`} ><path d="m6 9 6 6 6-6"></path>
                                            {/** this rotate is not clean architecture */}
                                        </svg>
                                    </span>
                                </button>
                            )}
                        >
                            <div className={`flex flex-col ${style.languageDropdownContainer}`}>
                                {lang !== "en" ? <button className={style.languageDropdownButton} onClick={() => setLang("en")} >
                                    <LanguageButton name="ENG" flag="🇬🇧" />
                                </button> : null}
                                {lang !== "ru" ? <button className={style.languageDropdownButton} onClick={() => setLang("ru")} >
                                    <LanguageButton name="РУС" flag="🇷🇺" />
                                </button> : null}
                                {lang !== "am" ? <button className={style.languageDropdownButton} onClick={() => setLang("am")} >
                                    <LanguageButton name="ՀԱՅ" flag="🇦🇲" />
                                </button> : null}
                                {lang !== "ge" ? <button className={style.languageDropdownButton} onClick={() => setLang("ge")} >
                                    <LanguageButton name="ქარ" flag="🇬🇪" />
                                </button> : null}
                            </div>
                        </Dropdown>
                    </div>
                </div>
            </div> : null
            }
        </header >
    )
}