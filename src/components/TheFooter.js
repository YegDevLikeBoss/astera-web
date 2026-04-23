import { useData } from "../store";

export default function TheFooter() {
    const { footer } = useData()

    return (
        <footer>
            {footer ?
                <div>
                    <p>{footer.content.copyright}</p>
                </div> : null}
        </footer>
    )
}