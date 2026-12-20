import os

from tests.utility import BotTestCase, with_frame_timeout, with_master_test_states


class TestStaticSoftResetsRealRng(BotTestCase):
    """
    Runs the mode like the bot does, with the real `wait_for_unique_rng_value()` instead of the test helper that
    forces a new RNG value on every reset. The helper hides resets that give the same Pokémon again, which the bot
    skips without logging anything.
    """

    RESETS = int(os.environ.get("SSR_RESETS", "20"))
    MAX_FRAMES = int(os.environ.get("SSR_MAX_FRAMES", "300000"))

    @with_master_test_states("SSR*.ss1", exclude=("SSR_SRA-Groudon*", "SSR_SRA-Kyogre*", "SSR_SRA-Ho-*"))
    @with_frame_timeout(MAX_FRAMES + 100000)
    def test_resets_are_logged_once_and_rarely_skipped(self):
        from modules.context import context
        from modules.encounter import EncounterValue
        from modules.modes.static_soft_resets import StaticSoftResetsMode
        from modules.modes.util.soft_reset import wait_for_unique_rng_value
        from tests.utility import ensure_save_game, mocked_wait_for_unique_rng_value

        mocked_wait_for_unique_rng_value.side_effect = wait_for_unique_rng_value

        self.assertTrue(StaticSoftResetsMode.is_selectable(), "The mode can't be selected in this state.")
        yield from ensure_save_game()

        battles = []
        battle_frames = []
        bot_mode = StaticSoftResetsMode()
        original_on_battle_started = bot_mode.on_battle_started

        def on_battle_started(encounter):
            battles.append((encounter.pokemon.personality_value, encounter.value))
            battle_frames.append(context.frame)
            return original_on_battle_started(encounter)

        bot_mode.on_battle_started = on_battle_started
        self.bot_mode.forward_hooks_to(bot_mode)

        frames = 0
        for _ in bot_mode.run():
            frames += 1
            if len(battles) >= self.RESETS or frames >= self.MAX_FRAMES or context.bot_mode == "Manual":
                break
            yield

        summary = f"{len(battles)} battles in {frames} frames"

        # The bot switches to Manual mode for a shiny (or a custom filter match): that's the mode working, so the
        # run just ends there. Anything else that stops it is a failure.
        stopped_on_encounter = False
        if context.bot_mode == "Manual":
            if not battles or not battles[-1][1].is_of_interest:
                self.fail(f"Switched to Manual mode: {context.message!r} ({summary})")
            context.bot_mode_instance.allow_ending_on_manual_mode = True
            stopped_on_encounter = True
        if len(battles) >= 200:
            pvs = [pv for pv, _ in battles]
            gaps = [b - a for a, b in zip(battle_frames, battle_frames[1:])]
            print(
                f"LONGRUN battles={len(battles)} distinct_pv={len(set(pvs))} "
                f"skipped_as_repeat={sum(1 for _, v in battles if v is EncounterValue.RepeatEncounter)} "
                f"frames_per_reset_first100={sum(gaps[:100]) // 100} last100={sum(gaps[-100:]) // 100}",
                flush=True,
            )
        if not stopped_on_encounter:
            self.assertGreaterEqual(len(battles), self.RESETS, f"Too few encounters: {summary}")

        # A reset that gives the same Pokémon as the one before is skipped without a trace, so it has to be rare.
        # R/S/E soft reset from the same RNG seed every time and have none. FR/LG use random seeds (about 1,300
        # of them), so the same one can come twice in a row by chance.
        repeats = [pv for pv, value in battles if value is EncounterValue.RepeatEncounter]
        allowed_repeats = 1 if context.rom.is_frlg else 0
        self.assertLessEqual(
            len(repeats), allowed_repeats, f"Resets gave the same Pokémon as the one before: {summary}"
        )

        # Every other encounter is logged exactly once: none lost, none twice.
        expected = [pv for pv, value in battles if value is not EncounterValue.RepeatEncounter]
        logged = [encounter.pokemon.personality_value for encounter in self.stats.logged_encounters]
        self.assertEqual(expected, logged, f"Encounters logged more or less than once: {summary}")
