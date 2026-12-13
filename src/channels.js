import catImage from "./images/cat.jpg";
import manImage from "./images/man.png";

/*
 * Every channel on the menu. Add an entry here and it takes the next free slot.
 *   id     unique name
 *   title  shown in the hover bubble
 *   image  picture on the channel
 */
export const channels = [
    { id: "cat", title: "Cat Channel", image: catImage },
    { id: "man", title: "Man Channel", image: manImage },
];

export const SLOTS_PER_PAGE = 12;
export const PAGE_COUNT = 4;
