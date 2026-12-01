# EN GAMING RP — PlayCanvas World Assembly Plan

## Current starting point

The existing `playcanvas/scripts/en-gaming-rp-bootstrap.js` builds a small greybox city from primitive boxes, a capsule player and a follow camera. It is not a realistic city and does not contain imported production buildings, cars, interiors or NPC models.

The separate PlayCanvas Editor project is not automatically synchronized with GitHub. A GitHub commit changes the repository only; the script and model assets must still be imported/configured in the Editor.

## Editor asset folder layout

Create these folders in the PlayCanvas Assets panel:

```
Assets/
  Scripts/
  World/
    Roads/
    Buildings/
    StreetProps/
    Nature/
    Lighting/
  Characters/
    Player/
    NPC/
    Animations/
  Vehicles/
    Cars/
    ServiceVehicles/
    Parts/
  Interiors/
    Shops/
    Homes/
    Offices/
    Garages/
  Audio/
  UI/
  Materials/
```

## First district — do not build the entire map at once

Build one polished, connected district before expanding:
1. Main road, side streets, sidewalks, crossings and intersections.
2. One residential street with 3–5 modular building types.
3. One commercial street with a convenience shop, café, clothing shop and dealership exterior.
4. One enterable shop interior and one enterable apartment.
5. One small park/plaza and a parking area.
6. Player spawn, one civilian NPC, one drivable car and clear interaction prompts.

Once the district is stable, create a second district using the same modular kit and add district streaming. Large open worlds are assembled as streamed cells; do not place every high-detail asset in memory at once.

## Import procedure for every model

1. Download only an approved asset with a verified licence and source record.
2. Prefer a single `.glb` file with materials and textures embedded.
3. In PlayCanvas Editor, open the Assets panel.
4. Drag the GLB into the correct folder in the Assets panel and wait for the import to finish.
5. Inspect the generated model/template and material assets.
6. Drag the model into the viewport to check scale, orientation and materials.
7. Rename it using a consistent prefix, for example `BLD_Shop_01`, `VEH_Sedan_01`, `PROP_StreetLamp_01`.
8. Add simplified collision geometry and configure physics only after the visual model is correct.
9. Save and launch a test scene before adding more assets.

PlayCanvas supports GLB directly and converts supported FBX/OBJ/DAE imports through its import pipeline. GLB is preferred for the web workflow. The Editor's upload/import limit is documented as 340 MB; keep individual files much smaller for browser performance.

## Scene and gameplay integration order

### Stage A — visual foundation
- Replace greybox road/building primitives with modular road and building assets.
- Establish one consistent PBR material palette and day lighting.
- Add sidewalks, crossings, signs, streetlights and vegetation.
- Keep a fallback greybox scene until the imported assets pass testing.

### Stage B — character
- Import a rigged player model and idle/walk/run animations.
- Configure a single movement controller; do not attach two scripts that both process WASD.
- Add a follow camera with wall collision and sensible camera distance.
- Test keyboard, mouse and touch input.

### Stage C — vehicles
- Import one fictional compact car first.
- Set a root entity, body visual, four wheel visuals, collision shapes and rigidbody.
- Add wheel/suspension physics and a proximity-based enter/exit interaction.
- Add a camera mode, speed display and safe vehicle reset.
- Only after the first car passes handling tests add more vehicle classes and traffic.

### Stage D — businesses and interiors
- Make each shop an interactable exterior entrance.
- Load the interior only after the player enters; unload or hide it after exit.
- Add a reusable shop template: entrance, counter, shelves, product display, interaction prompt and inventory/economy service.
- Add separate templates for café, clothing store, dealership, garage and residential property.
- Keep purchases and player balances server-validated when online play is introduced.

### Stage E — NPCs and activities
- Add civilian NPCs with idle/walk/talk animations and simple navigation.
- Give each NPC a schedule/role, dialogue entry and interaction range.
- Build one complete legal roleplay activity from start to finish before creating many incomplete jobs.

### Stage F — world scale and online
- Divide the city into spatial cells/districts.
- Load nearby assets and unload distant cells; visibility toggles alone do not free memory.
- Add LODs, instancing, compressed textures and baked lighting where appropriate.
- Connect multiplayer only after server authority, authentication, reconnects, moderation and persistence are tested.

## Acceptance tests

An item is not complete merely because its source file exists. Mark it complete only when:
- The asset imports without errors.
- It appears in the intended scene and has correct scale/orientation.
- Materials and textures load correctly.
- Collision/physics behave as expected.
- No console errors occur.
- It runs in a desktop browser.
- Touch controls and memory/performance are checked on a target mobile device.
- Its source and licence are recorded.

## Current blockers

- The PlayCanvas scene still needs hands-on Editor import and wiring.
- Production buildings, cars, people, interiors, audio and props have not been imported.
- The current bootstrap's primitive world is a placeholder.
- Real rigid-body vehicle/character physics and tested world streaming remain unfinished.
