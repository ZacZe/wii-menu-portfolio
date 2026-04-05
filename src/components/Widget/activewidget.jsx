import { useId } from "react";
import styles from "./widget.module.css";

export default function ActiveWidget( {imagePath} ) {
    const clipPathId = useId();

    return (
        <div className={styles.widgetContainer}>
            <svg className={styles.widgetSvg} viewBox="-6 -4 187 114" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <clipPath id={clipPathId}>
                        <path d="M 9.8438 2.8125 Q 86 0 161.7188 2.8125 Q 168.75 4.2188 170.1563 9.8438 Q 175 52 170.1563 95.625 Q 168.75 101.25 163.125 102.6563 Q 86 106 9.8438 102.6563 Q 4.2188 101.25 2.8125 95.625 Q -2 54 2.8125 9.8438 Q 4.2188 4.2188 9.8438 2.8125 Z" />
                    </clipPath>
                </defs>

                <image
                    className={styles.widgetImage}
                    href={imagePath}
                    x="-6"
                    y="-4"
                    width="187"
                    height="114"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath={`url(#${clipPathId})`}
                />

                <path className={styles.widgetOutline} d="M 9.8438 2.8125 Q 86 0 161.7188 2.8125 Q 168.75 4.2188 170.1563 9.8438 Q 175 52 170.1563 95.625 Q 168.75 101.25 163.125 102.6563 Q 86 106 9.8438 102.6563 Q 4.2188 101.25 2.8125 95.625 Q -2 54 2.8125 9.8438 Q 4.2188 4.2188 9.8438 2.8125 Z" />
            </svg>
        </div>
    );
}
