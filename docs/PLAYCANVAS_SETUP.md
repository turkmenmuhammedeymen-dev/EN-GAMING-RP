# PlayCanvas Editor Setup

This repository is the source/control point for project code and documentation. It does not automatically connect to the PlayCanvas project.

## Import the first prototype script
1. Open your EN GAMING RP project in PlayCanvas Editor.
2. In the Assets panel, create a new **Script** asset (JavaScript).
3. Name it `en-gaming-rp-bootstrap.js`.
4. Copy the complete source from this repository file:
   `playcanvas/scripts/en-gaming-rp-bootstrap.js`
5. Paste and save the asset.
6. Add a Script Component to the root entity or create an empty entity named `GameBootstrap`.
7. Add the script asset to the component and choose `enGamingRpBootstrap`.
8. Save and click **Launch**.

## Expected result
A generated greybox city block, a player capsule, a follow camera, a small HUD and movement controls. This is a functional starting point for editor validation, not a polished game.

## If it does not run
- Check the browser developer console for the first error.
- Confirm the script asset is attached to an entity with a Script Component.
- Confirm the script name is exactly `enGamingRpBootstrap`.
- Confirm the editor has finished saving before Launch.
- Send the first console error and a screenshot; do not randomly change unrelated project settings.

## Current limitation
The repository connector cannot create or edit scenes inside your PlayCanvas account. The script must be imported into the editor by you. GitHub commits do not automatically synchronize to PlayCanvas unless a deployment/integration is configured.
