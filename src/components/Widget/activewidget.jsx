import { useId } from "react";
import { WIDGET_PATH, WIDGET_VIEWBOX } from "./widgetShape";
import styles from "./widget.module.css";

export default function ActiveWidget({ title, imagePath, onOpen }) {
    const clipPathId = useId();

    return (
        <button type="button" className={styles.widgetButton} aria-label={title} onClick={(event) => onOpen(event.currentTarget)}>
            <svg className={styles.widgetSvg} viewBox={WIDGET_VIEWBOX} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                    <clipPath id={clipPathId}>
                        <path d={WIDGET_PATH} />
                    </clipPath>
                </defs>

                <image
                    href={imagePath}
                    x="-6"
                    y="-4"
                    width="187"
                    height="114"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath={`url(#${clipPathId})`}
                />

                <path className={styles.widgetOutline} d={WIDGET_PATH} />
            </svg>
            <span className={styles.widgetBubble} aria-hidden="true">{title}</span>
        </button>
    );
}
