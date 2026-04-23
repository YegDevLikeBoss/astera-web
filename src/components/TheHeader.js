import { Link } from "react-router";
import { useData } from "../store";
import Dropdown from "./Dropdown";

export default function TheHeader() {
    const { header, contacts, lang, setLang } = useData();
    const langMap = new Map();
    langMap.set('en', 'ENG');
    langMap.set('ru', 'РУС');
    langMap.set('am', 'ՀԱՅ');
    langMap.set('ge', 'ქარ');

    return (
        <header>
            {header ? <div>
                <Link to="/">ASTERA</Link>
                {/**logo */}
                <div>
                    {contacts ? <div>
                        {contacts.content.phone ? <p>{contacts.content.phone[0]}</p> : null}
                        {contacts.content.email ? <p>{contacts.content.email[0]}</p> : null}
                    </div> : null}
                    <div>
                        <Dropdown
                            closeOnInsideClick={true}
                            trigger={() => (
                                <button>{langMap.get(lang)}</button>
                            )}
                        >
                            <div style={{ background: "white", border: "1px solid black" }}>
                                {lang !== "ru" ? <button onClick={() => setLang("ru")} >РУС</button> : null}
                                {lang !== "en" ? <button onClick={() => setLang("en")} >ENG</button> : null}
                                {lang !== "am" ? <button onClick={() => setLang("am")} >ՀԱՅ</button> : null}
                                {lang !== "ge" ? <button onClick={() => setLang("ge")} >ქარ</button> : null}
                            </div>
                        </Dropdown>
                    </div>
                </div>
            </div> : null}
        </header>
    )
}