# StormMaster — Minecraft Bedrock Add-On: Supercell Cloud & El Reno Wedge Tornado

StormMaster is a lightweight Minecraft Bedrock Edition add-on (`.mcaddon`) that adds a giant, layered supercell storm cloud floating high in the sky and a huge El Reno style wedge tornado with a continuously spinning multi-vortex funnel. It is split into a behavior pack (entity definitions, thunderstorm-only spawn rules, and Script API logic) and a resource pack (blocky geometry, semi-transparent `entity_alphablend` rendering, per-bone spin animation, and a low-count mist particle effect). Both storm entities are persistent, drift slowly across the terrain like a real weather system, and the supercell pulls nearby mobs, items, and players toward it with upward suction — all driven by an efficient script interval so it stays smooth on phones, tablets, and PCs.

## Install
1. Open the packed `.mcaddon` file with Minecraft Bedrock Edition — both packs import automatically.
2. In your world settings, activate the **Supercell Storms** behavior pack and the **Supercell Storms Resources** resource pack.
3. Enable the **Holiday Creator Features** experiment in the world's Experiments settings.
4. Start the world (minimum engine version per manifest: 1.26.40).

## Use
1. **Natural spawning:** during a thunderstorm, supercell clouds and tornadoes can spawn rarely on the surface (low spawn weight, ambient population control, one at a time).
2. **Manual testing:** run `/summon stormfx:supercell_cloud` to place a storm cloud high in the sky, and `/summon stormfx:elreno_tornado` to spawn the wedge funnel.
3. **What happens:** the cloud drifts slowly with a random wandering heading and pulls all nearby entities and items within a 96-block radius toward it and upward (gentle impulses, script runs every 10 ticks). The tornado drifts faster and automatically teleports beneath its nearest supercell cloud (within 256 blocks) to ride along with the storm. The funnel spins continuously, with each bone rotating faster toward the top for the multi-vortex look, and a light mist particle effect (max 40 particles) adds ground haze.
4. **Removing storms:** `/kill @e[type=stormfx:supercell_cloud]` and `/kill @e[type=stormfx:elreno_tornado]`.
5. **Custom textures:** the resource pack references `textures/entity/elreno_tornado.png` and `textures/entity/supercell_cloud.png`; you can add or replace these PNGs in the resource pack to restyle the funnel and cloud.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/67ba207d-198b-4d22-adfe-e178109bf21a?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=67ba207d-198b-4d22-adfe-e178109bf21a
