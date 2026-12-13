import ActiveWidget from "../Widget/activewidget.jsx";
import EmptyWidget from "../Widget/emptywidget.jsx";
import BottomPanel from "../BottomPanel/BottomPanel.jsx";
import { channels, SLOTS_PER_PAGE } from "../../channels";
import styles from "./MainMenu.module.css";

function WidgetsPanel({ page }) {
    const firstSlot = page * SLOTS_PER_PAGE;

    return (
        <div className={styles.mainmenu}>
            {Array.from({ length: SLOTS_PER_PAGE }, (_, i) => {
                const channel = channels[firstSlot + i];
                return channel
                    ? <ActiveWidget key={channel.id} title={channel.title} imagePath={channel.image} />
                    : <EmptyWidget key={i} />;
            })}
        </div>
    );
}

export default function MainMenu() {
    return (
        <main className={styles.menuContainer}>
            <WidgetsPanel page={0} />
            <BottomPanel />
        </main>
    );
}
