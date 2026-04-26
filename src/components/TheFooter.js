import { useData } from "../store";
import style from "./TheFooter.module.css";

export default function TheFooter() {
    const { footer } = useData()

    return (
        <footer className={`flex flex-col center ${style.footer}`}>
            {footer ?
                <div className={`flex flex-col center ${style.container}`}>
                    <p className={style.copyright}>{footer.content.copyright}</p>
                </div> : null}
        </footer>
    )
}