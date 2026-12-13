import catImage from "./images/cat.jpg";
import manImage from "./images/man.png";

/*
 * Every channel on the menu. Add an entry here and it takes the next free slot.
 *   id          unique name
 *   title       shown in the hover bubble and on the title screen
 *   image       picture on the channel, which fades out once it has zoomed in
 *   background  (optional) picture that then fades in behind the title screen;
 *               plain light blue without one
 *   content     (optional) component shown after pressing Start, e.g. content: AboutMe
 */
export const channels = [
    { id: "cat", title: "Cat Channel", image: catImage },
    { id: "man", title: "Man Channel", image: manImage },
];

/* opened by the round buttons on the bottom panel; they take the same fields */
export const ziiScreen = { id: "zii", title: "Zii" };
export const mailScreen = { id: "mail", title: "Messages" };

export const SLOTS_PER_PAGE = 12;
export const PAGE_COUNT = 4;
