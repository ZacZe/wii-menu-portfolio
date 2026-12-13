import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./ChannelScreen.module.css";

const ZOOM_MS = 550;

function zoomDuration() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ZOOM_MS;
}

/* the clicked button's position, as keyframe values for the full screen frame */
function frameOver(element) {
    const { left, top, width, height } = element.getBoundingClientRect();
    return {
        left: `${left}px`,
        top: `${top}px`,
        width: `${width}px`,
        height: `${height}px`,
        borderRadius: `${width * 0.06}px`,
    };
}

const FULL_SCREEN = { left: "0px", top: "0px", width: "100vw", height: "100dvh", borderRadius: "0px" };

/*
 * Grows out of the button that was clicked until it fills the screen, shows the
 * channel's title screen, then its content once Start is pressed.
 */
export default function ChannelScreen({ channel, origin, onClosed }) {
    const frameRef = useRef(null);
    const closingRef = useRef(false);
    const backRef = useRef(null);
    const [open, setOpen] = useState(false);
    const [started, setStarted] = useState(false);
    const Content = channel.content;

    useLayoutEffect(() => {
        const zoom = frameRef.current.animate([frameOver(origin), FULL_SCREEN], {
            duration: zoomDuration(),
            easing: "cubic-bezier(0.45, 0, 0.2, 1)",
        });
        zoom.onfinish = () => {
            if (!closingRef.current) setOpen(true);
        };
        return () => zoom.cancel();
    }, [origin]);

    const close = useCallback(() => {
        if (closingRef.current) return;
        closingRef.current = true;
        setOpen(false);
        setStarted(false);
        /* start from the current size, in case it is closed before it finished opening */
        const from = { ...frameOver(frameRef.current), borderRadius: "0px" };
        const zoom = frameRef.current.animate([from, frameOver(origin)], {
            duration: zoomDuration(),
            easing: "cubic-bezier(0.45, 0, 0.2, 1)",
            fill: "forwards",
        });
        zoom.onfinish = onClosed;
    }, [origin, onClosed]);

    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.key === "Escape") close();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [close]);

    /* move keyboard focus along with whichever screen is showing */
    useEffect(() => {
        if (open) backRef.current?.focus({ preventScroll: true });
    }, [open, started]);

    /* and back to the button that opened it once this screen is gone */
    useEffect(() => () => origin.focus({ preventScroll: true }), [origin]);

    return (
        <div ref={frameRef} className={styles.frame} role="dialog" aria-modal="true" aria-label={channel.title}>
            {/* the channel's picture fades out once zoomed in, then its background fades in */}
            {channel.image && (
                <img className={`${styles.picture} ${open ? styles.pictureHidden : ""}`} src={channel.image} alt="" />
            )}
            <div
                className={`${styles.background} ${open ? styles.visible : ""}`}
                style={channel.background && { backgroundImage: `url("${channel.background}")` }}
            />

            {!started && (
                <div className={`${styles.titleScreen} ${open ? styles.visible : ""}`} inert={!open}>
                    <h1 className={styles.title}>{channel.title}</h1>
                    <div className={styles.buttonBar}>
                        <button ref={backRef} type="button" className={styles.pillButton} onClick={close}>Zii Menu</button>
                        <button type="button" className={styles.pillButton} onClick={() => setStarted(true)}>Start</button>
                    </div>
                </div>
            )}

            {started && (
                <div className={styles.content}>
                    <div className={styles.contentBody}>
                        {Content ? <Content /> : (
                            <>
                                <h1>{channel.title}</h1>
                                <p>Nothing here yet.</p>
                            </>
                        )}
                    </div>
                    <div className={styles.buttonBar}>
                        <button ref={backRef} type="button" className={styles.pillButton} onClick={close}>Zii Menu</button>
                    </div>
                </div>
            )}
        </div>
    );
}
