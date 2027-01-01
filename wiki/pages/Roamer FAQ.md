🏠 [`pokebot-gen3` Wiki Home](../Readme.md)

Roamer Hunt FAQ
================

## What's going on?

We are hunting the Roaming Pokémon of Hoenn: Latias/Latios.


## Do we HAVE to go through all that dialogue? Can't we save after it?

No. The game generates the Roaming Pokémon and all its stats -- including
whether it is shiny or not -- once the player answer's mum's question
about the colour. If we save at any point after that, we would always
encounter the same Pokémon with the same stats.

That question is part of a scripted scene that starts when the player
leaves his room. So that's the last place where we can save before the
Roamer is generated.


## Why do we hunt in _that_ particular spot?

tl;dr: Because Route 118 is where the Roaming Pokémon is most likely 
show up.

Longer answer: The Roamer moves each time the player switches maps. How it
moves depends on how the player does that:

- **Walking, cycling or surfing to the next map:** Most of the time (93.75%), the
  Roamer moves to a **neighbouring** route. Otherwise, it jumps to a random one.
- **Using a door, cave entrance, Fly, etc.:** It always jumps to a **random** route.

Route 118 has the most neighbours the Roamer can come from: Routes 110, 111,
117, 119 and 123. (Towns are ignored.)

With the path we take, the Roamer is on Route 118 about 9.3% of the time when we
arrive, considerably more often than on the on-land runner-up, Route 110 (6.72%).


## Why are we entering that house? (The Berry Master's house)

tl;dr: Because we need to get Route 118 out of our 'recently visited' list as
the Roamer avoids those.

Longer answer: The Roamer will not move to the map that the player was on
**two map changes ago**. (The only exception is when it jumps to a random route.)

If we only went from Route 118 to Route 123 and back, that map would be Route 118
itself, and we'd have just a 0.3% chance of finding the Roamer there.

Entering and leaving the house adds two more map changes:

Route 118 → Route 123 → **Berry Master's house** → Route 123 → Route 118

Now the blocked map is the house, where the Roamer never goes anyway. And that
house just happens to be the closest one.


## Why is Bot cycling in circles? Isn't there a risk we miss the Roamer?

Each tile we ride through the grass is a chance for an encounter. Being on a bike
lowers the encounter rate by 20%, but the Mach Bike is so fast that it's still
better than spinning on the spot.

Each visit, Bot rides 3 laps, or 48 tiles. (Just 2 laps when arriving from
Mauville, because it has already crossed some water and tall grass by then.)

If the Roamer is there, we have a chance of about 89% to run into it. So yes, we
can miss it. But on average, it's faster to leave and try again than to stay longer.


## How does Bot decide whether to choose Latias or Latios?

On each reset, Bot randomly picks the answer. So there could be several
Latios in a row, but on average we should see about equal amounts of either.


## Why is Staryu in our party?

Two reasons. First, its ability Illuminate doubles the encounter rate.

Second, its level: Staryu is at level 36 and higher than any Pokémon we
could encounter on Route 118 (including the water section), so using Repel
means we will never encounter anything other than the Roaming Pokémon.

The Roamer is at Level 40, so at a higher level than Staryu and thus won't
be repelled.


## How often is Bot spinning on each visit to Route 118? Isn't there a risk we miss the Roamer?

Yes, that can happen.

Each visit, Bot will do 35 turns (or just 20 when arriving from Mauville,
because it'll have traversed some tall grass and the water already.)

That gives us a very high chance to encounter the Roamer when it's on that
route, but not guaranteed. On average it's still faster than to spin longer
on each visit.


## How long does it take to find the Roamer?

Each round trip takes about 15 seconds and has a chance of about 8% to find
the Roamer. So on average, it takes about 12 trips, or a bit over 3 minutes.
Half of the time we find it within about 2 minutes, but with bad luck it can
take much longer.

Add to that about 2 minutes it takes for the soft reset and all that dialogue
with dad, mum, and the professor, you get **about 5 minutes per reset on
average, or 12 encounters/hour**.


## We can see the Roamer's location on the overlay map! Why does Bot still have to check the grass?

That location is read from memory, what you could not do on a regular GBA.

We show it there for viewers to enjoy, but our rule is that the bot should
not abuse its access to game memory and only do what someone with superhuman
reaction time could do on real hardware.

So, even though the bot technically _knows_ where the Roamer is, it mustn't
use that information and still check the grass each time.


## Wait, did the Roamer just appear on water?

Yes, that can happen. If the Roamer happens to be on Route 118 while we're
setting up, we can already encounter it during that brief surfing section.


## What will we do when we encounter a shiny?

We don't _need_ to catch it right now, and we don't have a party suitable
for that. We can't fetch other Pokémon because we had to save right
after the Pokémon League and end credits. There is no opportunity
to go to a PC and change the party. The PC in the player's room
only allows item management.

So Bot will throw a single Premier Ball, Latias/Latios will almost certainly
break free (only 0.416% chance to catch it in the first ball), and then flee.

We will catch it later. (For more information regarding our catch
strategy, [click here](https://gist.github.com/hanzi/810f6a43b9a2d45ea6b621c43835a5ee#strategy-for-the-roamer-latiaslatios).)


## Will Bot catch any Roamer with the same value in all 6 IVs?

No. The usual special catch rules for exceptional Pokémon like that are
suspended for Pokémon that you can only get one of.

This challenge requires us to get a _shiny_ of each Pokémon, so we would
fail the challenge if we were to catch a non-shiny Roamer.


## What happens if we see an anti-shiny Latias/Latios?

Someone in chat will probably be annoyed.
