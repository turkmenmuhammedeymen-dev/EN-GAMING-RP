# EN GAMING RP — Asset Catalog & Acquisition Plan

## Goal and current constraint

Target: a modern, realistic-feeling, browser-first open-world RP city. The current repository contains prototype geometry and scripts, not production 3D art. No asset packs have been purchased or imported into the PlayCanvas project yet.

**Acquisition policy:** start with zero-cost assets and original modular work. Do not buy anything or upload an asset until its exact licence, source page, file format, file size and intended use have been checked. Never use GTA V/FiveM extracts, ripped commercial-game assets, real vehicle badges/logos, or copied map/building layouts. Use fictional names, signage and vehicle designs.

## Asset groups required

| Priority | Asset group | Required contents | Initial use |
|---|---|---|---|
| P0 | City environment | asphalt, concrete, curb, sidewalks, road markings, terrain, sky/HDRI, lighting | First playable district |
| P0 | Modular buildings | low/mid-rise residential blocks, offices, shops, corner buildings, windows, doors, roofs, balconies | Street blockout and first art pass |
| P0 | Street props | streetlights, traffic lights, signs, bins, benches, bus stops, fences, barriers, hydrants, mailboxes | Visual density and navigation |
| P0 | Player character | one rigged human, walk/run/idle/turn animations, collision capsule | Third-person movement |
| P0 | Starter vehicles | one compact car, one sedan, one van; separate wheel meshes where available | Driving vertical slice |
| P1 | Commercial interiors | convenience shop, café, clothing store, dealership showroom, service garage | Enterable businesses |
| P1 | Residential interiors | apartment room set, house room set, doors, stairs, elevators, furniture | Property roleplay |
| P1 | Vehicle ecosystem | additional fictional sedans, hatchbacks, SUVs, vans, taxi, bus, delivery vehicle; wheel/door/light parts | Traffic and vehicle ownership |
| P1 | NPC population | varied rigged civilian characters, idle/walk/talk animations | Ambient city life |
| P1 | Business props | shelves, counters, checkout, clothing racks, café tables, computers, office desks, dealership desks | Functional shop scenes |
| P1 | Nature | trees, shrubs, grass, planters, rocks, park props | Parks and roadside planting |
| P2 | City landmarks | hospital exterior/interior, police/fire/civic service exteriors, transit hub, stadium/event venue | District identity |
| P2 | Audio | footsteps, doors, traffic ambience, engines, horns, city ambience, UI sounds | Soundscape |
| P2 | UI | map icons, interaction prompts, inventory, phone, vehicle HUD, minimap, shop panels | RP interface |
| P2 | World detail | decals, posters, shop signs, road grime, window variations, construction props | Final polish |

## Recommended free-first sources

These are discovery sources, not a claim that every required asset is already available there:

- **Poly Haven** — realistic 3D props, PBR textures and HDRIs. All its assets are CC0 according to its licence page: https://polyhaven.com/license
- **ambientCG** — realistic PBR materials, surfaces and some models. Its downloadable assets are CC0: https://docs.ambientcg.com/license/
- **Kenney** — useful clean game-ready props, UI and prototype kits. Kenney says assets on its asset pages are CC0: https://kenney.nl/support
- **PlayCanvas Asset Store** — inspect available editor-ready assets and each item's own terms: https://playcanvas.com/store
- **Sketchfab downloadable models** — only consider an individual model after checking that model's current licence and attribution requirements: https://sketchfab.com/

Important style note: Kenney and many free game packs are stylized. They are useful for blockout, UI and functional placeholders, but should not be mixed indiscriminately into the final realistic city. Poly Haven is the stronger starting point for realistic surface materials, props and lighting; distinctive hero buildings, vehicles and character sets may need original modelling or a separately approved asset.

## Licence and provenance rules

For every acquired file, record:
1. Exact asset title and creator.
2. Original asset-page URL and download date.
3. Exact licence name/version shown on that page or in the included licence file.
4. Whether attribution is required and the exact credit text.
5. Whether commercial use, modification and inclusion in a distributed game are allowed.
6. Whether the model contains trademarks, real-world logos, identifiable people or other third-party rights.
7. File name, format, size, texture resolution and PlayCanvas import status.

CC0 is preferred. CC-BY can be considered only when attribution is recorded and included in the game credits. Reject CC-BY-NC, editorial-only, unclear, or no-redistribution licences for the game. A site's general licence does not override a different licence attached to an individual item. A CC0 copyright licence does not automatically clear trademarks, logos, likeness or privacy rights.

## Technical acceptance requirements

- Prefer **GLB** for 3D models; PlayCanvas recommends GLB and supports model hierarchy, PBR materials and animations.
- FBX may be used when GLB is unavailable; expect to check materials after import.
- Keep textures embedded in GLB where practical; otherwise store and link each texture explicitly.
- Use metres and a consistent scale/pivot. Character height should be close to a plausible human scale; vehicle wheels must touch the ground.
- Separate visual mesh from simplified collision mesh.
- Use LODs for large buildings and vehicles where available.
- Avoid excessive 4K/8K textures in the browser build. Use sensible texture sizes and compressed textures.
- Reuse modular pieces and instancing for repeated windows, streetlights, trees and props.
- Each asset must pass: import, correct scale, material check, collision check, browser load, desktop test and mobile performance check.

## Folder convention

Store approved assets in PlayCanvas, and keep provenance records in this repository:

```
assets/
  README.md
  manifest/
    asset-register.csv
  licenses/
    <creator-or-pack>/
      LICENSE.txt
      source.txt
  references/
    district-style/
```

Large binary models should be uploaded to the PlayCanvas project or an approved asset store rather than committed blindly to Git. Keep this GitHub repository for scripts, manifests, documentation and small optimized files.

## Acquisition status

- [ ] No third-party assets have been acquired yet.
- [ ] No assets have been imported into the PlayCanvas Editor yet.
- [ ] No paid purchases are authorized or required for the first prototype.
- [ ] Asset register and licence records are required before production use.

This document is a plan. It does not claim that assets have been downloaded, paid for, imported, or tested.
