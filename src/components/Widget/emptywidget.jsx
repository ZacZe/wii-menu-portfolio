import { useId } from "react";
import { WIDGET_PATH, WIDGET_VIEWBOX } from "./widgetShape";
import styles from "./widget.module.css";

export default function EmptyWidget() {
    const gradientId = useId();

    return (
        <div className={styles.widgetContainer} aria-hidden="true">
            <svg className={styles.widgetSvg} viewBox={WIDGET_VIEWBOX} xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#e2e4e6" />
                        <stop offset="0.5" stopColor="#f1f2f3" />
                        <stop offset="1" stopColor="#dcdee0" />
                    </linearGradient>
                </defs>
                <path className={styles.widgetOutlineEmpty} d={WIDGET_PATH} fill={`url(#${gradientId})`} />
                <text className={styles.widgetWatermark} x="86.5" y="65" textAnchor="middle">Zii</text>
            </svg>
        </div>
    );
}
