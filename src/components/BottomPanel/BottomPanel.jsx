import styles from "./bottomPanel.module.css";

export default function BottomPanel() {
    return (
        <div className={styles.bottomPanelContainer}>
            <svg
                className={styles.bottomPanelSvg}
                viewBox="0 -2 1154 210"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                <path
                    className={styles.bottomPanelLine}
                    d="M 0 0 H 174 C 220 0 247 4 279 18 C 316 34 344 62 379 76 C 409 88 447 92 499 92 H 677 C 729 92 767 88 797 76 C 832 62 860 34 897 18 C 929 4 956 0 1002 0 H 1154"
                />
            </svg>
        </div>
    );
}
