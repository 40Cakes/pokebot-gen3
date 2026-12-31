🏠 [`pokebot-gen3` Wiki Home](../Readme.md)

Roamer Hunt FAQ
================

## What's going on?

We are hunting the Roaming Pokémon of Hoenn, Latias/Latios.


## Do we HAVE to go through all that dialogue? Can't we save after it?

No. The game generates the Roaming Pokémon and all its stats -- including
whether it is shiny or not -- once the player answer's mum's question
about the colour. If we save at any point after that, we would always
encounter the same Pokémon with the same stats.

That question is part of a scripted scene that starts when the player
leaves his room. So that's the last place where we can save before the
Roamer is generated.


## Why do we hunt in _that_ particular spot?

tl;dr: Because Route 118 is the route that the Roaming Pokémon will be on
most often.

Longer answer: The way the Roaming Pokémon moves works like this: Each time
the the player switches maps (i.e. enters another route, a building, etc.)
the Roamer moves.

Most of the time (93.75%), it will move to a **neighbouring** route to the
one it's currently on. (In the other case, 1/16th of the time, it picks a
route at random.)

Because Route 118 has the most neighbouring routes -- towns are ignored, so
Route 118 is adjacent to Routes 111, 117, 110, 119, and 123 -- it is visited
most often.

On average, the Roamer spends ~12% of the time on Route 118, nearly double
that of the runner-up, Route 110.


## Why are we entering that house? (The Berry Master's house)

Like mentioned above, the Roamer will usually move to adjacent routes. But
in that case, there is a catch: The Roamer will **not** move to a route that
the player has recently been on.

The game 'remembers' the last 2 maps that the player visited, so these cannot
be visited by the Roamer.

So if we were to only move from Route 118 to Route 123 and back to Route 118,
our history would look like this:

1. Route 123
2. Route 118

Meaning that Route 118 could not be visited by the Roamer.

So we need one more map transition to 'purge' Route 118 out of our location
history, and that house just happens to be the closest other map. Entering and
leaving it makes our location history look like this:

1. Route 123
2. Berry Master's House.

The only exception is that 1/16th case where the Roamer chooses a random
destination. In that case the location history is not checked.

But that only happens in 6.25% of cases, so we'd be much less likely to
encounter the Roamer.


## How does Bot decide whether to choose Latias or Latios?

On each reset, Bot randomly picks the answer. So there could be several
Latios in a row, but on average we should see about equal amounts of either.


## Why is Staryu in our party?

Staryu is at level 36 and higher than any Pokémon we could encounter on
Route 118 (including the water section), so using Repel means we will
never encounter anything other than the Roaming Pokémon.

The Roamer is at Level 40, so at a higher level than Staryu and thus won't
be repelled.


## How often is Bot spinning on each visit to Route 118? Isn't there a risk we miss the Roamer?

Yes, that can happen.

Each visit, Bot will do 35 turns (or just 20 when arriving from Mauville,
because it'll have traversed some tall grass and the water already.)

That gives us a very high chance to encounter the Roamer when it's on that
route, but not guaranteed. On average it's still faster than to spin longer
on each visit.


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
