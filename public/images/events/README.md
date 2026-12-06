# Recent events — photos live here

Drop event photos into these folders. Then update the matching `imagePaths` in
`src/data.ts` → `EVENTS`. Keep descriptive kebab-case names (e.g. `session.jpg`).

## Folders

- `prakriti-resource-center/` → Event: **Prakriti Resource Center**
  - referenced as `/images/events/prakriti-resource-center/<name>`
- `ime-group/` → Event: **IME Group**
  - compressed `.jpg` files (`group-image.jpg`, `session.jpg`, `certification.jpg`, `training-back-view.jpg`, `certification-female-participants.jpg`) referenced as `/images/events/ime-group/<name>`
- `nist-higher-education/` → Event: **NIST Higher Education Faculty** (album on `/gallery/`)
  - referenced as `/images/events/nist-higher-education/<name>`

Missing/extra files are fine — the gallery shows exactly the paths in `imagePaths`,
and any 404 renders a tasteful placeholder automatically.

To add a whole new event: copy an existing block in `EVENTS` in `src/data.ts`,
create a new folder here, and update `imagePaths`.