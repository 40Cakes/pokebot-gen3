import {mapCoordinates} from "./hoenn-map.js";

/**
 * An icon on a `<hoenn-map>`, centred on the location given by `map-group` and `map-number`.
 *
 * It is hidden if that location is missing or not on the map.
 *
 * The optional `animation` attribute can be `pulse` or `heartbeat` (see `hoenn-map.css`.)
 */
export default class MapIcon extends HTMLElement {
    static observedAttributes = ["map-group", "map-number", "src", "alt"];

    constructor() {
        super();

        /** @type {HTMLImageElement | null} */
        this.sprite = null;
    }

    connectedCallback() {
        this.updatePosition();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === "map-group" || name === "map-number") {
            this.updatePosition();
        } else {
            this.updateSprite();
        }
    }

    updatePosition() {
        const coordinates = mapCoordinates[`${this.getAttribute("map-group")},${this.getAttribute("map-number")}`];
        if (coordinates) {
            const [top, left] = coordinates;
            this.style.top = `${top * 100}%`;
            this.style.left = `${left * 100}%`;
            this.style.display = "";
        } else {
            this.style.display = "none";
        }
    }

    updateSprite() {
        const src = this.getAttribute("src");
        if (src) {
            if (!this.sprite) {
                this.sprite = document.createElement("img");
                this.append(this.sprite);
            }

            if (this.sprite.getAttribute("src") !== src) {
                this.sprite.src = src;
            }
            this.sprite.alt = this.getAttribute("alt") ?? "";
        } else if (this.sprite) {
            this.sprite.remove();
            this.sprite = null;
        }
    }
}
