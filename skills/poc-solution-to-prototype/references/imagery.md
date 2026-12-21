# Imagery: real photos of people, companies and things

A prototype with no faces, logos or photos reads as a wireframe; one with drawn icons reads as a mock. Use **real photographs**, chosen for the context, as in earlier POCs: real portraits for the people in the loop, real logos for companies, real product and place photos from the client's own site or open libraries. Collect the photos for everyone and everything drawn **before the first sketch** (step 19a), list them in the "Imagery" line per screen at Gate B, and collect the rest in Step 20 with the data pack.

## What gets an image

| Who or what | Where it shows | Image | Source, in this order |
|---|---|---|---|
| The client | Cover, rail, letterheads, documents | Official logo | `scripts/fetch_logo.py` (design-system.md) |
| Cast: the app's users and the humans in the loop (approver, officer, field agent, reviewer) | Avatar menu, persona switch, assignees, approvals, activity, notifications, call drawers | Real portrait photo | Free-licence stock libraries (for example Unsplash's free licence or Pexels; never premium tiers) |
| Hero and archetype customers, patients, supplier contacts | Record header, conversation, call, customer portal | Real portrait photo | Same |
| People in generated lists | Table rows | Real portrait for the first page of each main list; initials beyond it | Same |
| Real companies named on screen: data sources, integrations, carriers, banks, bureaus, regulators, marketplaces | Source chips, evidence, integration lists | Official logo, small | `fetch_logo.py`: the company's own site or press kit, or an open-licence collection |
| Fictional customer, supplier or partner companies | Account lists, record headers, drawers, follow-ups | A logo for every company: a square in its own brand colour with a Material Symbols glyph for what it does (burger chain: lunch_dining; grocer: shopping_basket; hospital: local_hospital). Colours differ from each other and from the client. Never initials, never a real or look-alike logo | `make_org_logos.py` → `assets/org-<id>.png`, picked up by `App.logo` |
| Physical things that carry the story (whatever the client's records describe: products, goods, property, equipment, vehicles, sites) | Record header, comparison, evidence, map hover card | Real photo that matches the record's fields | 1. The client's own site or CDN (their real products). 2. Open-licence collections (for example Wikimedia Commons). 3. Free-licence stock |
| Places | Site panels, cover | The map, plus a real photo when the story turns on the place | Open-licence collections, free-licence stock |

`scripts/make_assets.py` (drawn avatars and illustrations) is a **last resort** only when no browser can be used. Say so in the decision log and in the "what is real / what is represented" table, and replace them as soon as a browser is available.

## Choosing the photos

1. **Fit the context.** Build each search from the data pack: for a person, their role, region, age range and the setting and dress of the client's industry and country; for a thing, the record's own fields (type, material, size, colour, condition, setting). Look at a candidate sheet first and pick deliberately; drop off-topic results (sports shots, costumes, heavy filters, logos or text in frame).
2. **One style per app.** Portraits: head and shoulders, plain or office background, natural light, eyes visible, face-centred crop. Things: the item clearly, plain or real setting, no watermark.
3. **One person, one face.** The same person shows the same photo everywhere (avatar, approval, call, activity, notification). Images are keyed by the cast id, never re-rolled between screens.
4. **A thing matches its record.** The photo shows what the record's fields say (same type, count, material, size and setting), and each distinct thing gets its own photo rather than one image reused for several. If nothing matches, ask the person or show no image, never a wrong one.
5. **What is not allowed.** No public figures or celebrities; no photos of the client's real employees or customers unless the person supplies them for this use; no images from news or social media; no watermarked or paid stock; no Unsplash+ or other premium images; no copyrighted characters or artworks; no competitor logos. Fictional companies never get a real company's logo or a look-alike.
6. **Credit and licence.** Record the source page and credit for every photo (`manifest.json`, then the BRD's "what is real / what is represented" table). Open-licence images keep their licence line (licence and author); add the credit in the app's About or footer where the licence requires attribution.
7. **Offline.** Every image is a file in `build/app/assets/`; `build.py` inlines them as `window.ASSETS[name]`. Nothing loads from the web when the prototype runs.
8. **Small.** People 256 × 256, things 480 × 360 (or 640 wide for a hero photo), logos 240 × 120; JPEG; all assets together under 3 MB.

## Getting real photos into the workspace

The cloud workspace cannot reach image hosts, and pages may not be allowed to download several files. The person's browser can see the images, and a browser screenshot always comes back as a file here. So photos come through a **contact sheet**:

1. **Find candidates** in Claude in Chrome (or the built-in browser): search a free-licence library with its free-licence filter on, an open-licence collection, or the client's own product pages. Collect each image's direct URL at a size about twice the tile (most image hosts take width and crop parameters in the URL; use the host's own), together with the photo's page, author and licence.
2. **Lay out a sheet on the host's own page** (its content policy allows its own images): set `window.POC_SHEET = { w, h, items: [{ name, url }] }` and run `scripts/browser_sheet.js` with the javascript tool. One sheet per tile size and host. It returns a layout JSON.
3. **Screenshot** the tab with `save_to_disk: true` at full scale (`scale: 1`); the result names the saved file in this workspace.
4. **Cut**: `python3 scripts/sheet_cut.py <saved file> --layout '<layout JSON>' --out build/app/assets --credits '{"<file name>": ["<photo page>", "<author, licence>"]}'`. Look at every cut file before using it. Repeat for the `rest` the layout lists.
5. **Alternative, higher resolution:** if the page may download a file, fetch the images in the page, pack them into one JSON of data URLs, download it to the person's connected Downloads folder, stage it, and unpack it with `scripts/import_images.py`. Chrome allows one automatic download per site unless the person allows more, so pack everything for a host into a single file. Tell the person what was saved to their Downloads.
6. Close the tabs you opened; reload any page you rewrote.

## How it is wired

- `data-pack.json`: `cast[].photo`, `records[].photo`, `orgs[].logo` hold file names (`"photo": "person-<cast id>.jpg"`).
- App code: `App.avatar(person, size)`, `App.logo(org, size)` and `App.thing(record, w, h)` in the template read `window.ASSETS` and fall back to initials or nothing, so a missing file never breaks a screen.

## Check (final-check.md)

- Every person in the cast and every hero or archetype has a real portrait, the same everywhere; every named real company has its logo; every story-carrying thing has a real photo that matches its fields.
- No public figure, no real client staff or customer, no competitor logo, no watermark, no premium stock; every photo has its source and credit in the manifest.
- No drawn avatars or illustrations left in place of photos unless the decision log says why.
- No broken images; total assets under 3 MB.
