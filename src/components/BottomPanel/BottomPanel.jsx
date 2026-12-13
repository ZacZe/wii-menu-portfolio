import Clock from "./Clock.jsx";
import { mailScreen, ziiScreen } from "../../channels";
import styles from "./bottomPanel.module.css";

const EDGE_PATH = "M 0 0 H 174 C 220 0 247 3.36 279 15.12 C 316 28.56 344 52.08 379 63.84 C 409 73.92 447 77.28 499 77.28 H 677 C 729 77.28 767 73.92 797 63.84 C 832 52.08 860 28.56 897 15.12 C 929 3.36 956 0 1002 0 H 1176";

export default function BottomPanel({ onOpen }) {
    return (
        <div className={styles.bottomPanelContainer}>
            <svg
                className={styles.bottomPanelSvg}
                viewBox="0 -12 1176 152"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="bottomPanelGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#dfe2e5" />
                        <stop offset="1" stopColor="#bfc4c9" />
                    </linearGradient>
                </defs>
                <path fill="url(#bottomPanelGradient)" d={`${EDGE_PATH} V 140 H 0 Z`} />
                <path className={styles.bottomPanelDarkLine} d={EDGE_PATH} />
                <path className={styles.bottomPanelLine} d={EDGE_PATH} />
                <Clock centerX={588} />
            </svg>

            <button type="button" className={`${styles.roundButton} ${styles.ziiButton}`} aria-label={ziiScreen.title} onClick={(event) => onOpen(ziiScreen, event.currentTarget)}>
                <span aria-hidden="true">Zii</span>
            </button>
            <button type="button" className={`${styles.roundButton} ${styles.mailButton}`} aria-label={mailScreen.title} onClick={(event) => onOpen(mailScreen, event.currentTarget)}>
                <svg viewBox="0 0 40 28" aria-hidden="true">
                    <rect x="2" y="2" width="36" height="24" rx="3" />
                    <path d="M 3 4 L 20 17 L 37 4" />
                </svg>
            </button>
        </div>
    );
}
