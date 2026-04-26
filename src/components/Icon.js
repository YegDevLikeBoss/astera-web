import clsx from "clsx";
import styles from "./Icon.module.css";
import parse from "html-react-parser";

export default function Icon({
    size = 40,
    variant = "circle",
    bgColor = "#fff",
    bg,
    contentColor = "#fff",
    text,
    icon,
    iconGrowFactor = 0.6,
    textGrowFactor = 0.5,
    noPadding = false
}) {
    const isText = Boolean(text);

    return (
        <div
            className={clsx(
                styles.container,
                variant === "circle" ? styles.circle : styles.square
            )}
            style={{
                width: size + "px",
                height: size + "px",
                backgroundColor: bgColor,
                background: bg,
            }}
        >
            {icon && (
                <div
                    className={styles.icon}
                    style={{
                        width: noPadding ? size : size * iconGrowFactor,
                        height: noPadding ? size : size * iconGrowFactor,
                        color: contentColor,
                    }}
                >{parse(icon)}</div>
            )}

            {isText && (
                <span
                    className={styles.text}
                    style={{
                        fontSize: noPadding ? size : size * textGrowFactor,
                        color: contentColor
                    }}
                >
                    {text}
                </span>
            )}
        </div>
    );
};