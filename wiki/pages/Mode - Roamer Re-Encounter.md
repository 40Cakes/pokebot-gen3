🏠 [`pokebot-gen3` Wiki Home](../Readme.md)

# 🏃 Roamer Re-Encounter Mode
This mode helps with encountering a Roaming Pokémon again after it has fled a battle.

It will run around the map (using Repel to avoid any other encounters) until it
encounters the Roamer, in which case it switches back to manual mode.

## Requirements for Ruby/Sapphire/Emerald
![](../../modules/web/static/sprites/pokemon/normal/Latias.png)
![](../../modules/web/static/sprites/pokemon/normal/Latios.png)

1. The Roaming Pokémon must be active.
2. The first non-fainted Pokémon in your party must be between level 14 and 40.
3. You should have plenty of Max Repel in your inventory (though Super Repel and 
   regular Repel will also work.)
4. You must be on one of these maps:
   - Route 110
   - Slateport City
   - Slateport Battle Tent (R/S) / Slateport Contest Hall (Emerald)
   - Route 121
     - (Emerald) You need to have defeated the first trainer when entering the route from Lilycove City
   - Lilycove City
   - the house to the left of the Pokémon Center in Lilycove City
   - Route 113
     - (Emerald) You need to have defeated the couple of trainers when entering the route from Fallarbor Town
   - Fallarbor Town
   - the Pokémon Center in Fallarbor Town
   - Route 117
     - You need to have defeated the couple of trainers when entering the route from Verdanturf Town
   - Verdanturf Town
   - the Pokémon Center in Verdanturf Town
   - Route 103
   - Oldale Town
   - the house to the left of the PokéMart in Oldale Town
   - Route 101
   - Littleroot Town
   - May's house in Littleroot Town

5. Optional, but it speeds things up: Have the Mach Bike in your inventory.


## Requirements for FireRed/LeafGreen
![](../../modules/web/static/sprites/pokemon/normal/Raikou.png)
![](../../modules/web/static/sprites/pokemon/normal/Entei.png)
![](../../modules/web/static/sprites/pokemon/normal/Suicune.png)

1. The Roaming Pokémon must be active.
2. The first non-fainted Pokémon in your party must be between level 6 and 50.
3. You should have plenty of Max Repel in your inventory (though Super Repel and
   regular Repel will also work.)
4. You must be on one of these maps:
    - Route 1
    - Pallet Town
    - the Rival's house in Pallet Town
5. Optional, but it speeds things up: Have the Bicycle in your inventory.


## Game Support
|          | 🟥 Ruby | 🔷 Sapphire | 🟢 Emerald | 🔥 FireRed | 🌿 LeafGreen |
|:---------|:-------:|:-----------:|:----------:|:----------:|:------------:|
| English  |    ✅    |      ✅      |     ✅      |     ✅      |      ✅       |
| Japanese |    ✅    |      ✅      |     ✅      |     ✅      |      ✅       |
| German   |    ✅    |      ✅      |     ✅      |     ✅      |      ✅       |
| Spanish  |    ✅    |      ✅      |     ✅      |     ✅      |      ✅       |
| French   |    ✅    |      ✅      |     ✅      |     ✅      |      ✅       |
| Italian  |    ✅    |      ✅      |     ✅      |     ✅      |      ✅       |

✅ Tested, working

🟨 Untested, may not work

❌ Untested, not working
