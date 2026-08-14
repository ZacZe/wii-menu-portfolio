import styles from "./bottomPanel.module.css";

export default function BottomPanel() {
    return (
        <div className={styles.bottomPanelContainer}>
            <svg
                className={styles.bottomPanelSvg}
                viewBox="2 -12 1150 152"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                <path
                    className={styles.bottomPanelFill}
                    d="M 0 0 H 174 C 220 0 247 3.36 279 15.12 C 316 28.56 344 52.08 379 63.84 C 409 73.92 447 77.28 499 77.28 H 677 C 729 77.28 767 73.92 797 63.84 C 832 52.08 860 28.56 897 15.12 C 929 3.36 956 0 1002 0 H 1154 L 1154 336 L 0 336 L 0 0 Z"
                />
                <path
                    className={styles.bottomPanelDarkLine}
                    d="M 0 0 H 174 C 220 0 247 3.36 279 15.12 C 316 28.56 344 52.08 379 63.84 C 409 73.92 447 77.28 499 77.28 H 677 C 729 77.28 767 73.92 797 63.84 C 832 52.08 860 28.56 897 15.12 C 929 3.36 956 0 1002 0 H 1154"
                />
                <path
                    className={styles.bottomPanelLine}
                    d="M 0 0 H 174 C 220 0 247 3.36 279 15.12 C 316 28.56 344 52.08 379 63.84 C 409 73.92 447 77.28 499 77.28 H 677 C 729 77.28 767 73.92 797 63.84 C 832 52.08 860 28.56 897 15.12 C 929 3.36 956 0 1002 0 H 1154"
                />
            </svg>
        </div>
    );
}
