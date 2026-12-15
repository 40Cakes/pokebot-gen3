import {
    calculatePSP,
    colouredShinyValue,
    diffTime,
    formatInteger, genderSprite,
    speciesSprite, itemSprite, overlaySprite,
    renderTableRow,
    shortInteger, emptyTableRow, numberOfEncounterLogEntries
} from "../helper.js";

const tbody = document.querySelector("#shiny-log tbody");

/**
 * @param {PokeBotApi.GetShinyLogResponse} shinyLog
 */
function updateShinyLog(shinyLog) {
    tbody.innerHTML = "";

    for (let index = 0; index < numberOfEncounterLogEntries; index++) {
        if (shinyLog.length <= index) {
            tbody.append(emptyTableRow(9));
            continue;
        }

        const entry = shinyLog[index];
        const successful =
            entry.shiny_encounter.outcome === "Caught" ||
            entry.shiny_encounter.outcome === "InProgress" ||
            entry.shiny_encounter.outcome === null ||
            entry.shiny_encounter.type === "roamer";

        const sprite = speciesSprite(entry.shiny_encounter.pokemon.species_name_for_stats, "shiny");
        if (!successful) {
            sprite.classList.add("unsuccessful");
        }

        let extraSprite =itemSprite(entry.shiny_encounter.pokemon.held_item);
        if (!successful) {
            extraSprite = overlaySprite("cross");
        } else if (entry.shiny_encounter.type === "roamer" && entry.shiny_encounter.outcome === "OpponentFled") {
            extraSprite = overlaySprite("hourglass");
        }

        tbody.append(renderTableRow({
            timeSinceEncounter: diffTime(entry.phase.end_time, null, true),
            sprite: [
                sprite,
                genderSprite(entry.shiny_encounter.pokemon.gender),
                extraSprite,
            ],
            shinyValue: colouredShinyValue(entry.shiny_encounter.pokemon.shiny_value),
            phaseEncounters: formatInteger(entry.phase.encounters),
            phaseDuration: diffTime(entry.phase.start_time, entry.phase.end_time),
            psp: calculatePSP(entry.phase.encounters),
            totalSpeciesEncounters: shortInteger(entry.snapshot.species_encounters),
            shinySpeciesEncounters: shortInteger(entry.snapshot.species_shiny_encounters),
            totalEncounters: shortInteger(entry.snapshot.total_encounters),
        }));
    }
}

export {updateShinyLog};
