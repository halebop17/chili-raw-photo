<div align="center">

# Chili RAW

### A photo culler, RAW developer, and asset manager, built just for the modern Mac.

<img src=".github/images/chili-raw.png" alt="Chili RAW on a MacBook Pro" width="900">

**[⬇︎ Download Chili RAW 2.0](https://github.com/halebop17/chili-raw-photo/releases/latest)**

<sub>
<b>macOS 15 Sequoia or later · Apple silicon (M1 or newer)</b><br>
<a href="https://github.com/halebop17/chili-raw-photo/releases">Browse all releases</a> ·
<a href="https://monokern.app/chili-raw">Website</a> ·
<a href="https://monokern.app/chili-raw/manual">Read the manual</a> ·
<a href="https://monokern.app/chili-raw/changelog">What's new</a> ·
<a href="https://github.com/halebop17/chili-raw-photo/issues">Report a problem</a>
</sub>

`macOS 15+`  `Apple silicon`  `v2.0`  `Free to use`  `No account`

</div>

<br>

## About Chili RAW

Chili RAW is a complete RAW photo workflow for the Mac.

The grid is a full asset manager: burst stacking, filters for rating, flag, media type,
place and people, Smart Folders, Collections, and search that finds a photo by filename,
keyword, place — or by what is in the picture. The develop side is a non-destructive RAW
pipeline with tone, curves, colour, local adjustments and masking, plus LUTs and a full
film darkroom. Add culling, geotagging, metadata editing and export, and
it is the toolset you would expect from a professional RAW editor, in one window.

It reads the folders you already have. Nothing is imported, copied or uploaded, and your
original files are never modified.

It runs on Apple silicon and nothing else. The develop pipeline is built on Metal and Core
Image, the AI runs on the Neural Engine, and the interface is native AppKit and SwiftUI
rather than an imitation of one.

**All of that is free** — no account, no watermark, no time limit, and nothing withheld
from it. A Pro licence adds the film darkroom, the paint canvas, the on-device AI tools
and depth-based bokeh.

---

## What it does

### Cull
- Ratings, picks, rejects and colour flags, all from the keyboard.
- Burst **Stacks** — a run of frames collapses into one tile until you open it.
- **Compare** and **Survey** side-by-side modes, with zoom and pan synced across panes.
- A hover **Loupe** showing real pixels under the cursor, with focus peaking.
- An on-device Vision score that puts the likely keepers first.
- A distraction-free Darkroom for judging a frame with nothing else on screen.

### Shoot tethered *
- Connect a Canon, Nikon, Fujifilm or Sony camera by USB: each photo lands in your folder and in the grid as you take it, and stays on the camera's card.
- Live View, shutter speed, aperture and ISO from the Mac, a preset on every new photo, and the latest one full screen.
- Tried so far with a real Sony A7C; the other makes with simulated cameras. Test yours in the free trial first, and see [the camera list](https://monokern.app/chili-raw/features/tethering).

### Develop
- **Three RAW decoders you choose between** — Apple CIRAWFilter, the Adobe DNG SDK, and LibRaw with your own DCP profiles — and **three tone mappers** (AgX, Standard, Minimal).
- Compressed DNG, including the JPEG XL compression DNG 1.7 introduced.
- Tone, curves, colour mixing, texture, clarity and a physical dehaze.
- RAW highlight recovery drawn from the file's own headroom.
- **Twelve kinds of mask** that add, subtract and intersect.
- **Feather and Edge** on a detected mask — one softens the boundary, the other moves it in or out by an exact distance, which is what a slightly-too-wide cutout actually needs.
- **Refine Edges** on any mask, so it snaps to the outlines in the photo, and saved mask effects you can reuse.
- Sky, Object and Depth masks, and portrait editing by face part. *
- Heal (also along a wire or a hair in one stroke), Clone, and cross-frame dust detection.
- **Smooth skin** — paint over skin to even out its tone while keeping its pores. *
- **Generative Remove** — paint over an object and the background is rebuilt. *
- **AI denoise**, motion-blur rescue and AI Detail. *
- **Bokeh** — a depth-driven optical blur with a five, six or seven-blade iris. *
- **Lens corrections** from your camera's own tables, Adobe's lens profiles if they are on your Mac, or the bundled Lensfun database, and chromatic aberration and colour fringes removed from the photo itself.
- Crop, straighten, perspective, and auto level across a whole selection — and **Upright**, which stands a photo's verticals up and levels its horizontals.
- Calibration, a Global colour-grading wheel, and white balance presets for raws.
- Multiple **versions** per photo, batch editing with Auto Sync, and **Proof** mode.

### Film Labor *
- 34 colour negative film profiles across twenty-two stocks, black-and-white films from FP4 Plus and Tri-X to Delta 3200, eight slide films and ten papers. The real stocks are modelled from published datasheets.
- Chili Originals: films of our own, built from the same physics — Poblano 200, a portrait colour negative; Shishito 100, a clean modern one; Ghost 800T, a tungsten film for nights; Ancho 400, a black-and-white; and Habanero 100, a slide film with forgiving highlights.
- The stages a real frame goes through: exposure onto the negative, halation, grain, the print, and the light you view it under.
- A ring-around that renders your own frame at seven steps either side of where you are.

### Organise
- A searchable catalog with Smart Folders — by camera, lens, ISO, focal length, rating, flag or file type — and Collections.
- Make new folders without leaving the app.
- **Import from a card** into date folders, with every copy checked against its original and photos already imported left out.
- Search across filenames, IPTC and Vision keywords — or by what is in the picture. *
- **People** — faces detected, grouped and named, entirely on your Mac.
- Geotagging with **offline** place names: no geocoding service, no network request.
- EXIF/IPTC editing in bulk — location, alt text and usage terms included — written to the file or an XMP sidecar, and copied from one photo to others.
- Vault backups to another drive.

### Pixels *
- A layer canvas over the developed photo: type, borders, glowing date stamps, dithered gradient washes, and a Deluxe-Paint palette.
- **Enlarge** — click an object and scale it up in place.

### Export
- JPEG (jpegli), JPEG XL, HEIC, 16-bit TIFF and layered PSD, in sRGB, Display P3, Adobe RGB or ProPhoto RGB.
- Resize with output sharpening applied to the pixels that actually get written.
- AI upscaling when you are enlarging past the original. *
- Batch renaming from templates (date, camera, lens, sequence…), metadata policy, GPS and person-info stripping.
- **Add to Apple Photos** straight from the right-click menu.

### Video
- Clips sit in the grid with the photos, play full screen, and take a colour grade applied frame by frame on export — HEVC or H.264, in a MOV or MP4.

<sub><i>Features marked with an asterisk (*) require a Pro licence.</i></sub>

---

## Installing

1. Download the `.dmg` from [Releases](https://github.com/halebop17/chili-raw-photo/releases/latest).
2. Drag **Chili RAW** to your Applications folder.
3. Open it.

---

## Privacy

- **Your photos stay where they are.** Chili RAW reads folders on your disk. It never imports, copies or moves your originals, and never overwrites your pixels.
- **No account, no telemetry, no analytics, no crash reporting.**
- **Nothing is uploaded.** No image ever leaves your Mac. Place names come from a table inside the app, and every AI model runs on your own hardware.

---

## Chili RAW Pro

You can support development and unlock every feature with a **Pro licence — $29.90
lifetime**, one payment, every update included.

It is a licence rather than a subscription — nothing expires, and nothing stops working if
you never pay again. One licence covers **up to five Macs you use yourself**; if you need it
on more than that, please buy a second one. Buy it on the website, or inside the app under
`Settings` ▸ `Licence`.

**[Unlock Chili RAW Pro →](https://monokern.app/chili-raw/pricing)**

Even without a licence the app stays useful indefinitely: culling, developing, cataloguing,
geotagging and export are free, with no account, no watermark and no time limit. A 7-day
trial is available if you want to evaluate the Pro features before deciding.

---

## Bugs, requests, questions

Open an [issue](https://github.com/halebop17/chili-raw-photo/issues/new/choose).
There are three forms — a bug, an unsupported camera, and a feature request — and they ask
for your Mac, your camera and which RAW decoder you had selected. That last one matters more
than it sounds: Chili RAW reads RAW files through three different decoders, and a camera can
be handled correctly by one and badly by another, so knowing which you were on is often the
whole diagnosis.

If you can attach a single unedited file from the card, a colour or decoding bug usually gets
fixed in one pass instead of three.

---

<div align="center">

© 2026 Chili RAW  ·  Not affiliated with Adobe, Apple, Fujifilm,
Kodak or any other manufacturer named in the app.

</div>
