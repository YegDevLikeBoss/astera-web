export default function MainContactItem({
    name, icon, value
}) {
    return (
        <div>
            <h3>{name}</h3>
            <p>{value}</p>
        </div>
    )
}