import { Outlet } from "react-router";

export default function TheSection() {
    return (
        <section>
            <div>{/* used for header offset */}</div>
            <div>
                <Outlet />
            </div>
        </section>
    )
}