
import Icon from "../components/Icon";
import style from "./MainContactItem.module.css";

export default function MainContactItem({
    name, icon, value
}) {
    return (
        <div className={`flex flex-col center ${style.container}`}>
            <Icon size="64" variant="circle" bgColor="#1F4E79" bg="#1F4E79" icon={icon} contentColor="#fff" iconGrowFactor={0.4375} />
            <h3 className={style.title}>{name}</h3>
            <p className={style.description}>{value}</p>
        </div>
    )
}