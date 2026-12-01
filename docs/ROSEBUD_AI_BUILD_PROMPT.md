# EN GAMING RP — Rosebud AI Build Brief

Paste the full prompt below into Rosebud AI. Work inside the currently open Rosebud project. Do not create a separate unrelated demo.

---

## MASTER PROMPT (English)

You are helping build **EN GAMING RP**, an original, modern, realistic 3D open-world roleplay game for desktop browsers and mobile browsers. The long-term ambition is a large city roleplay experience. Build a stable, genuinely playable **first vertical slice** now; do not pretend that a full GTA-scale game can be generated in one step.

### 1. Work in the existing project
- Continue in the currently open project/workspace.
- Use the engine and tools supported natively by this platform. Do not require Unity, Unreal, Node.js, a local terminal, or local software installation.
- Create and modify the actual playable scene and project files, not just a concept image or written plan.
- Keep the project runnable in the browser preview.
- Before large changes, preserve a working checkpoint/duplicate if the platform supports it.

### 2. First playable district
Create one compact but convincing modern city district with:
- A clear road network: one main avenue, connected side streets, intersections, sidewalks, pedestrian crossings, lane markings and street lights.
- A small skyline with varied building silhouettes and believable proportions.
- A convenience store, supermarket frontage, car dealership, garage/service building, fuel station and a small civic/plaza area.
- Parking bays, parked cars, traffic signs, benches, bins, trees, planters and other street props.
- A visible district boundary and a clear player spawn point.
- A distant skyline/background that makes the district feel like part of a larger city without rendering an enormous empty map.

### 3. Playable character and camera
- Add one third-person player character with idle and walk/run animation where supported.
- Add smooth keyboard movement (WASD and arrow keys), sensible acceleration, turning and a follow camera.
- Add mobile touch controls that work on a touchscreen and do not cover important UI.
- Prevent the character from walking through buildings and solid obstacles.
- Keep controls responsive and make the player spawn on the ground, not inside geometry.

### 4. Vehicles
- Add at least one original civilian car model (not a real-world trademarked/ripped model).
- Provide a simple enter/exit interaction and a drivable arcade prototype with steering, acceleration, braking/reverse and collision boundaries.
- Add a parked vehicle at the dealership and parking spaces.
- Keep vehicle control separate from walking control. Do not claim realistic rigid-body physics unless actually implemented and tested.

### 5. Roleplay interactions
- Add a small number of NPC pedestrians with simple idle/walk behaviour.
- Add an interaction prompt when the player is close to an NPC or business.
- Make the store, dealership and garage recognizable and interactable at least through a simple information/menu panel. Do not fake fully functioning shops, purchases or inventories.
- Add one simple courier/delivery objective with a visible destination marker and completion feedback.
- Add a clean HUD showing game title, interaction hint and current objective.

### 6. Visual quality
- Aim for a coherent realistic-modern visual style: PBR-like materials, believable glass/concrete/asphalt, daylight with soft shadows, ambient lighting and restrained signage.
- Use original, platform-provided, public-domain or clearly licensed assets only. Do not use GTA/FiveM rips, copyrighted game assets, scraped models or trademarked branding.
- If suitable production assets are unavailable, create clean modular placeholder geometry and label it as prototype content. Never claim placeholder blocks are final realistic assets.
- Use optimized meshes, simple collision proxies, LOD/instancing or batching where supported. Avoid excessive real-time lights and huge textures.

### 7. Technical quality and verification
- Ensure the scene starts without runtime errors.
- Check that the player can move, the camera follows, collisions work, the vehicle can be entered/driven/exited, and the main interaction prompt appears.
- Test the browser preview after each major stage. Fix errors before adding more features.
- Do not add fake online multiplayer, fake save systems, fake shops, or fake server connectivity. Multiplayer and persistent economy are later milestones requiring a real backend.
- Do not expose secrets, API keys or credentials in client code.
- Prefer maintainable, clearly named entities and scripts.

### 8. Deliverables
At the end, provide:
1. A working playable browser preview.
2. A list of scene objects and scripts created.
3. The exact project files/scripts that can be exported or copied.
4. Any platform limitations or errors that remain.
5. A short list of the next three concrete tasks.

**Priority order:** (1) working scene and player movement, (2) road/building collision, (3) vehicle enter/drive/exit, (4) NPC/business interactions, (5) visual polish. Do not skip verification.

---

## Follow-up prompts (send one at a time)

### Follow-up A — Fix the playable core
Inspect the current project. Do not redesign it. Fix all errors that prevent preview from starting. Verify player movement, follow camera, collision boundaries and mobile controls. Report exactly what you tested.

### Follow-up B — Improve the city district
Improve the existing district with modular building facades, storefronts, sidewalks, street furniture, trees, road markings, parking bays and lighting. Preserve performance and all existing gameplay. Do not replace working scripts.

### Follow-up C — Vehicle prototype
Add or repair one civilian car with enter/exit interaction, steering, acceleration, braking/reverse and basic collision. Verify each control in preview. Do not claim realistic physics.

### Follow-up D — NPCs and roleplay
Add a few NPCs, proximity interaction prompts, simple business information panels and one delivery objective. Keep all interactions functional and test them.

### Follow-up E — Export and integration
Explain how to export/download the actual project source, scene and assets from this platform. List file paths and formats. Do not give only screenshots or a video. Preserve all licences/attributions for imported assets.
