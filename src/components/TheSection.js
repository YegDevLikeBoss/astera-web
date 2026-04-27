import { Outlet } from "react-router";

export default function TheSection() {
    return (
        <section>
            <div>
                <Outlet />
            </div>
        </section>
    )
}