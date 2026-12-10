/** @type {HTMLDivElement} */
const roamerInfoBox = document.getElementById("roamer-info");

/** @type {HoennMap} */
const roamerMap = document.querySelector("#roamer-info hoenn-map");

/** @type {MapIcon|null} */
let roamerIcon = null;

/** @type {MapIcon|null} */
let playerIcon = null;

/** @type {boolean} */
let roamerBoxIsVisible = false;

/**
 * @param {OverlayState} state
 */
const updateRoamerBox = (state) => {
    if (!state.roamerMode) {
        if (roamerBoxIsVisible) {
            roamerInfoBox.style.display = "none";
            roamerBoxIsVisible = false;
        }
        return;
    }

    if (!roamerBoxIsVisible) {
        roamerInfoBox.style.display = "block";
        roamerBoxIsVisible = true;
    }

    if (state.roamer === null) {
        roamerMap.setAttribute("disabled", "disabled");
    } else {
        roamerMap.removeAttribute("disabled");
    }

    if (!playerIcon) {
        playerIcon = document.createElement("map-icon");
        playerIcon.setAttribute("src", "/static/sprites/stream-overlay/icon_player.webp");
        roamerMap.append(playerIcon);
    }

    if (state.map) {
        playerIcon.setAttribute("map-group", state.map.map.map_group);
        playerIcon.setAttribute("map-number", state.map.map.map_number);
    }

    if (!roamerIcon) {
        roamerIcon = document.createElement("map-icon");
        roamerIcon.setAttribute("animation", "heartbeat");
        roamerMap.append(roamerIcon);
    }

    if (state.roamer) {
        roamerIcon.setAttribute("src",
            state.roamer.pokemon.species === "Latias"
                ? "/static/sprites/stream-overlay/icon_latias.webp"
                : "/static/sprites/stream-overlay/icon_latios.webp");
        roamerIcon.setAttribute("map-group", state.roamer.location.map_group);
        roamerIcon.setAttribute("map-number", state.roamer.location.map_number);
    }
};

export {updateRoamerBox}
