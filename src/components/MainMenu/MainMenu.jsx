/* components and one cascading style sheet */
import ActiveWidget from "../Widget/activewidget.jsx";
import EmptyWidget from "../Widget/emptywidget.jsx";
import BottomPanel from "../BottomPanel/bottomPanel.jsx";
import styles from "./MainMenu.module.css";

/* images and stuff */
import catImage from "../../images/cat.jpg";
import manImage from "../../images/man.png";

function WidgetsPanel() {
    return (
        <div className={styles.mainmenu}>
            <ActiveWidget imagePath={catImage} />
            <ActiveWidget imagePath={manImage} />
            <EmptyWidget />
            <EmptyWidget />

            <EmptyWidget />
            <EmptyWidget />
            <EmptyWidget />
            <EmptyWidget />

            <EmptyWidget />
            <EmptyWidget />
            <EmptyWidget />
            <EmptyWidget />
        </div>
    );
}

export default function MainMenu() {
    return (
        <div className={styles.menuContainer}>
            <WidgetsPanel />
            <BottomPanel />
        </div>
    );
};
