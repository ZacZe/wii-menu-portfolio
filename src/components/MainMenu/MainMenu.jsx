import { useCallback, useState } from "react";
import ActiveWidget from "../Widget/activewidget.jsx";
import EmptyWidget from "../Widget/emptywidget.jsx";
import BottomPanel from "../BottomPanel/BottomPanel.jsx";
import ChannelScreen from "../ChannelScreen/ChannelScreen.jsx";
import { channels, PAGE_COUNT, SLOTS_PER_PAGE } from "../../channels";
import styles from "./MainMenu.module.css";

function WidgetsPanel({ page, hidden, onOpen }) {
    const firstSlot = page * SLOTS_PER_PAGE;

    return (
        <div className={styles.mainmenu} inert={hidden}>
            {Array.from({ length: SLOTS_PER_PAGE }, (_, i) => {
                const channel = channels[firstSlot + i];
                return channel
                    ? (
                        <ActiveWidget
                            key={channel.id}
                            title={channel.title}
                            imagePath={channel.image}
                            onOpen={(button) => onOpen(channel, button)}
                        />
                    )
                    : <EmptyWidget key={i} />;
            })}
        </div>
    );
}

function PageArrow({ direction, onClick }) {
    const isNext = direction === "next";

    return (
        <button
            type="button"
            className={`${styles.arrow} ${isNext ? styles.arrowNext : styles.arrowPrevious}`}
            aria-label={isNext ? "Next page" : "Previous page"}
            onClick={onClick}
        >
            <svg viewBox="0 0 40 60" aria-hidden="true">
                <path d={isNext ? "M 8 8 L 33 30 L 8 52 Z" : "M 32 8 L 7 30 L 32 52 Z"} />
            </svg>
        </button>
    );
}

export default function MainMenu() {
    const [page, setPage] = useState(0);
    /* the open channel and the button it zooms out of, or null on the menu */
    const [current, setCurrent] = useState(null);

    const openChannel = (channel, origin) => setCurrent({ channel, origin });
    const closeChannel = useCallback(() => setCurrent(null), []);

    return (
        <>
            <main className={styles.menuContainer} inert={current !== null}>
                <div className={styles.pages} style={{ transform: `translateX(${-100 * page}%)` }}>
                    {Array.from({ length: PAGE_COUNT }, (_, i) => (
                        <WidgetsPanel key={i} page={i} hidden={i !== page} onOpen={openChannel} />
                    ))}
                </div>
                {page > 0 && <PageArrow direction="previous" onClick={() => setPage(page - 1)} />}
                {page < PAGE_COUNT - 1 && <PageArrow direction="next" onClick={() => setPage(page + 1)} />}
                <BottomPanel onOpen={openChannel} />
            </main>
            {current && <ChannelScreen channel={current.channel} origin={current.origin} onClosed={closeChannel} />}
        </>
    );
}
