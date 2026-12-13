import { useEffect, useState } from "react";
import styles from "./bottomPanel.module.css";

/* which of the seven segments are lit for each digit, and where each one is drawn */
const DIGITS = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgedc", "abc", "abcdefg", "abcdfg"];
const SEGMENTS = {
    a: "M 4 0 H 18",
    b: "M 21 3 V 18",
    c: "M 21 24 V 39",
    d: "M 4 42 H 18",
    e: "M 1 24 V 39",
    f: "M 1 3 V 18",
    g: "M 4 21 H 18",
};

function Digit({ value, x }) {
    return (
        <g transform={`translate(${x} 0)`}>
            {Object.entries(SEGMENTS).map(([name, path]) => (
                <path
                    key={name}
                    d={path}
                    className={value !== "" && DIGITS[value].includes(name) ? styles.segmentOn : styles.segmentOff}
                />
            ))}
        </g>
    );
}

/* Drawn inside the bottom panel's svg: digital time in the dip, date underneath. */
export default function Clock({ centerX }) {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const hours = now.getHours() % 12 || 12;
    const minutes = now.getMinutes();
    const weekday = now.toLocaleDateString("en-US", { weekday: "short" });

    return (
        <>
            <g transform={`translate(${centerX - 67} 18)`}>
                <Digit value={hours >= 10 ? 1 : ""} x={0} />
                <Digit value={hours % 10} x={32} />
                <g className={styles.clockColon}>
                    <circle cx={67} cy={12} r={3} />
                    <circle cx={67} cy={30} r={3} />
                </g>
                <Digit value={Math.floor(minutes / 10)} x={80} />
                <Digit value={minutes % 10} x={112} />
                <text className={styles.clockPeriod} x={144} y={43}>{now.getHours() < 12 ? "AM" : "PM"}</text>
            </g>
            <text className={styles.date} x={centerX} y={121} textAnchor="middle">
                {weekday} {now.getMonth() + 1}/{now.getDate()}
            </text>
        </>
    );
}
