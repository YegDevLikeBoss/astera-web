import { Outlet } from "react-router";
import style from "./TheSection.module.css";

export default function TheSection() {
    return (
        <section>
            <div className={style.headerOffset}>{/* used for header offset */}</div>
            <div>
                <Outlet />
            </div>
        </section>
    )
}