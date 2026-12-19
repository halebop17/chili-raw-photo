---
title: "Settings"
description: "Every preference in Chili RAW, tab by tab: files, backups, AI models, cache, updates and Shortcuts automation, and the keyboard reference."
sidebar:
  order: 13
---

Open Settings with **⌘,** (or **Chili RAW → Settings…**). The window has eight tabs: **General**, **Files**, **Backups**, **Shortcuts**, **Performance**, **AI**, **Licence** and **Updates**. Everything is saved the moment you change it.

## General

**Appearance**

- **Theme** and **Accent color** — the app's look. The default is the dark, neutral-grey theme the develop views are judged against.
- **Photo surround** — the colour behind the photograph itself, separately from the chrome. What surrounds a picture changes how you read it: against black, shadows look lighter than they are and you tend to darken too far; against white, highlights look duller. **Theme default** keeps the surround each page already had — with one exception: the area around the artwork in Pixels used to be the window grey, and now matches the other photo pages. **Black**, **White** and **Custom grey** override it on Develop, the Lightbox, Compare, Survey, Version Compare, Film Labor's stage and Pixels, all at once. Panels and the filmstrip do not change. Custom is a grey slider rather than a colour picker on purpose — a tinted surround biases your colour judgement the same way a dark one biases tone.

**Startup**

- **Reopen last folder on launch** — reopens whatever you were browsing when you last quit. On by default.
- **Default sort order** — how a newly opened folder is ordered: *Filename (A → Z)* (default), *Capture date (oldest first)*, *Capture date (newest first)*, or *File size (largest first)*. You can still re-sort any folder from the grid toolbar.
- **Folder loading** — **Catalog** (recommended) opens folders instantly from the index; **Live** re-reads every file from disk on open — always current, but slow on large folders. In Catalog mode, changes made outside the app appear after a right-click → **Synchronize Folder**.

**Modules**

- **People**, **Film Labor** and **Pixels** are off by default because they go beyond the core cull-and-develop workflow. Until you turn one on here, its sidebar row stays greyed-out (visible so you know it exists). Flip the toggle to activate the tab and its ⌘ shortcut.

**Places**

- **Look up place names for geotagged photos** — photos with GPS get a city, region and country from a table bundled inside the app; **no network request, ever**. Nothing within 50 km means no name rather than a wrong one. Names show up in the Geo tab's filter, the search row's **Place** field, and the grid's Filter band. Data © GeoNames, CC BY 4.0.

**RAW decoding**

These decide what a RAW file looks like before you touch a slider. Changing one re-renders your edited raw thumbnails so the grid answers honestly — an *unedited* raw won't change, because its thumbnail is the preview your camera wrote into the file and no decoder ever runs for it.

- **Default look** — which tone-mapper a freshly-opened image starts on: **Chili RAW (AgX)** (the filmic default), **Standard** (Lightroom-style: the Adobe render plus your chosen profile), or **Minimal** (no automatic tone at all — see Tone Mapping). You can still switch per photo on the Edit tab.
- **DNG decoder** — how `.dng` files are decoded. The **Adobe DNG SDK** gives correct colour and orientation for DxO JPEG-XL and other DNGs; **Apple** is the fallback / comparison option.
- **Proprietary raw decoder** — for ARW / CR2 / CR3 / NEF. **LibRaw** renders through the DCP camera profile you pick below, for colour that follows your camera rather than macOS's default interpretation (falls back to Apple on failure); **Apple** is the default. On macOS 27, Apple decodes the cameras it supports with **RAW 9**, its newest processing, and every other camera with the newest version it has; there is nothing to choose. The caption under the Develop tabs names the version a photo uses, such as *Apple · RAW 9*. DNGs stay on RAW 8.
- **Colour profile** — which Adobe DCP profile the LibRaw path renders through, read from your Lightroom / ACR profiles. *Adobe Standard* is the neutral default; the *Camera* looks emulate the maker's JPEG rendering.
- **Open RAW files at the aspect ratio set in the camera** — on by default. A RAW shot at 16:9 or 1:1 opens cropped to that ratio, with the rest of the sensor a drag away (see **As Shot** under the Geometry tab). Turned off, every RAW opens at the full sensor frame — unedited ones in the grid included, unlike the settings above.

**DNG previews**

- **Embedded preview size** — the size of the JPEG preview written by **Catalog ▸ Update Embedded DNG Preview**: *Full* matches the image's pixel dimensions, *Medium* caps the long edge at 2048 px for smaller files and faster writes.

**Browse**

- **Grid thumbnail size** — drag from 96 px to 384 px (default 192 px). This is the same control as the size slider in the grid toolbar.
- **Grid image info** — whether each tile's filename + dimensions caption shows only when you hover (*Display on hover*, the default) or stays pinned on every tile (*Always display for all images*).
- **Grid Loupe (hover magnifier)** — on by default. When on, the Loupe button and the **`** key are available in the grid. Turn it off to remove the feature entirely.
- **Focus peaking** — tints the in-focus edges red so critical focus is objective, not eyeballed — in the Loupe, the Lightbox, Compare, Survey and Develop. Off by default; you can also toggle it live with its shortcut.
- **Rate & advance** — after you rate or flag a *single* photo, focus jumps to the next one so you can cull a whole shoot from the keyboard. Off by default. A multi-select batch stays put so it never runs away from you.
- **Confirm before deleting** — ask before moving files to the Trash with ⌫. The confirmation's *Don't Ask Again* button turns this off.

**People**

- **Automatically scan new photos for faces** — when you open a folder, its photos are scanned for faces in the background (results appear in the People tab). Off by default, because scanning loads a large model and is CPU-heavy.

**Develop**

- **Mask overlay color** — the tint used for the mask coverage overlay in the Develop view. *Blue* (default), *Red*, *Yellow*, *Green* — or **Grayscale**, which replaces the photo with the mask itself (white covers, black is free) and reads a soft edge far better than a tint over the picture.

## Files

**Write target** — where rating, keyword, and GPS edits are written:

- **Directly into file** (default) — modifies the original DNG/JPEG in place.
- **XMP sidecar file** — writes a `.xmp` file next to the original and leaves the photo itself untouched. When reading, Chili RAW merges both and the sidecar wins.

**Pairing**

- **RAW + JPEG pairing** — how a matching RAW and JPEG of the same frame are shown: *Show separately* (default), *Merge · prefer RAW*, or *Merge · prefer JPEG*. This affects newly opened folders — reopen the current folder to apply a change.

When a pair is merged, the frame carries a small amber **RAW** / **JPEG** badge in its corner — on the grid tile and at the top left of the Develop canvas, beside the before/after buttons — saying which of the two you are looking at. Amber marks a pair: a single raw's hover tag and a clip's length are white. Click the badge to switch to the other file; right-click the photo and choose **Show …** if you have turned tile badges off. The choice is per photo, outranks the setting above for that frame only, and is remembered between sessions.

Switching changes *which file the frame is*, not how one file is developed. The RAW and the JPEG each keep their own edits, versions, ratings and sidecars, and an export gives you whichever one is currently shown.

**Film LUTs**

- **LUT folder** — click **Choose…** to link a folder of `.cube` LUTs (scanned recursively). They then appear in the Develop view's Grading tab under the LUT picker. **Clear** unlinks it.

## Backups

Everything about copies of your work — the Vault, and the per-folder safety net.

- **Vault location** — the drive or folder your dated backups go to (an external drive is recommended). **Reveal in Finder** and *Change location* are on the right-click menu. Full details in [chapter 14](/manual/collections-and-backups/).
- **What to back up** — **Include photos (full mirror)** off means a small dated zip of your edits and database; on means the photo files are mirrored too (incremental — only changed files are copied).
- **Automatic backup** — on quit, Chili RAW can back up **Off**, **Remind** (asks first) or **Silent** (just does it), with a **Frequency** that limits how often it fires. Set a Vault location first.
- **Status** — freshness, progress, and a **Back Up Now** button. The ten most recent dated backups are kept; older ones are removed after a backup that completed. A backup that fails says so and names what it could not copy; **Copy Details** puts the full list, with paths, on the clipboard.
- **Per-folder file backup** — a separate safety net: **Back up files before writing** (on by default) copies each original into a hidden `.chiliraw-backups` folder beside it before metadata is written to it, then removes the copy once the written file is confirmed readable. If a write leaves a file that cannot be read back, the copy stays and Chili RAW says so.

## AI

Every AI feature runs **on-device — no image ever leaves your Mac.** The app ships with **no** AI models: each one is downloaded here on demand and can be deleted at any time. The built-in Subject and Person masks use macOS directly and need no download.

- **Activate AI features** — the master switch. With it off, no model runs and the AI controls stay out of the way.
- **AI-Free Mode** — for competitions that don't allow AI. It hides every tool that changes a photo with AI: the AI masks (Subject, Person, Background, Sky, Object, Depth and face parts), Generative Remove, Bokeh, Fog, Motion Blur's Depth, AI Denoise, AI Detail, Deblur and AI upscaling. People and photo search stay, since they find photos without changing them, and so do the classic masks, Auto and Match Colours. Classic noise reduction takes AI Denoise's place. Edits already made with an AI tool still show.
- **The model list**, grouped by what each does: **Download** fetches one (under 1 MB to 4 GB; the 4 GB *Generative Remove (Best) and Extend* model needs a Mac with 16 GB of memory, and says so on one that has less), **Cancel** stops a download, **Delete** removes it. A model whose download has moved on shows *“A newer version is available”* with an **Update** button — **nothing ever downloads by itself**, the model you have keeps working in the meantime, and a cancelled or failed update leaves it exactly where it was. No restart needed.
- **Storage** — how much the installed models take, **Model Licenses…** (every model's licence and author), and **Remove All AI Models**.
- Some entries are macOS-version-gated (*Upscale 4× (Apple)* needs macOS 26) and say so rather than disappearing.
- **Model location** — where the downloaded models live, `~/Library/Application Support/Chili RAW/models/` by default. Click **Move…** to put them on another drive (an external SSD, say) and save room on your boot disk. Models already downloaded are **moved, not fetched again**, and a model that is already present in the folder you pick is used where it is rather than copied over. **Reset to Default** brings them back. The models always land in a `Chili RAW/models` subfolder of whatever you choose, so picking a drive's root doesn't scatter a dozen folders across it.
- If you move the models to an external drive and then unplug it, the tab shows **Models unavailable** rather than failing quietly: nothing has been lost, and the models come back when the drive does. If the drive is gone for good, reset the location and download them again.

## Shortcuts

Every shortcut in this tab is rebindable. It groups them into **Main views**, **Grid** (Grid Loupe, focus peaking, show focus point, select all), **Comparison modes** (Compare, Survey, Compare Versions), **Develop tabs** (Geometry, Grading, Repair, Masking), **Develop loupe** (before/after zoom), **Proof**, **Grid bands** (filter ribbon, stack settings), **Display** (Darkroom, cheat-sheet, sidebar, filmstrip) and **Culling** (the rating and flag keys).

To rebind: **click a shortcut chip**, then **press the new combination**. **Esc** cancels and keeps the current key; **Delete** resets that one row to its default. **Reset all to defaults** at the bottom restores every binding at once.

Only the actions listed on this tab are rebindable — the app-wide keys (⌘O, ⌘S, ⌘Z, ⌘F, copy/paste, Delete) and the in-viewer keys (I, Z, arrows) are fixed. The rating and flag keys *are* rebindable, under **Culling**.

## Performance

**Develop**

- **Preview quality** — how large Develop renders the photo while you edit. Smaller is faster: sliders and switching photos respond sooner, most of all on large files. Export is always full size.
- **Photos ahead** — **Off**, **1**, **2** or **3**: how many of the next photos Develop opens in the background while you look at the current one, so moving on to them is quicker. Each one uses memory while it waits.

**Cache**

Chili RAW keeps a disk cache of thumbnails and previews so folders reopen instantly.

- **Cache size** — **Automatic** (with a *never use more than N GB* ceiling) or a fixed **Maximum thumbnail cache size**. When the cache exceeds the limit, the oldest folders are evicted on the next launch.
- **Current disk usage** and free space on the drive — click **Refresh** to measure, or **Clear cache** to wipe it (thumbnails regenerate as you browse).
- **Face thumbnails** — the small crops behind the People view. They're kept *out* of the size limit and never evicted (cheap to store, expensive to rebuild); **Clear face thumbnails** re-crops every photo with a face on your next visit to People.
- **Cache location** — click **Move…** to relocate the cache to another drive (for example an external SSD) to save room on your boot disk; existing thumbnails are moved, not regenerated. **Reset to Default** returns it to the standard location.

**Storage**

How much space Chili RAW's caches and AI models take. **iPhone sending, left over** is what an interrupted send to the iPhone left behind; **Clear** removes it.

## Updates

Chili RAW installs its own updates — no downloading a disk image and dragging anything.

- **Check for Updates Now** asks straight away and tells you either way, including when you are already up to date. It is also in the **Chili RAW** menu.
- **Check for updates automatically** — on, once a day. It costs a few kilobytes and is how a fix actually reaches you.
- **Download updates in the background** — off unless you turn it on. An update is around 145 MB, so Chili RAW asks before fetching one; leave this off if you are often on a phone hotspot.
- Every Chili RAW update is included, and a Pro licence is yours for good.

## Automation — the Shortcuts app

Chili RAW's actions appear in Apple's **Shortcuts** app, so a job you do often can become a shortcut, a Finder Quick Action or a Folder Action. There are eight, and they are **Pro**:

| Action | What it does |
|---|---|
| **Export Photos** | Exports the photos you pass in, using one of your saved export presets. |
| **Apply Develop Preset** | Applies one of your saved develop presets to the photos you pass in. |
| **Set Rating** | None, or one to five stars. |
| **Set Flag** | Pick, reject, or no flag. |
| **Set Colour Label** | Sets a colour label on the photos you pass in. |
| **Add Keywords** | Adds keywords, keeping the ones the photos already have. `Places > Japan > Kyoto` files one inside others, as in the keyword list. |
| **Find Photos** | Returns the photos in a folder with at least a **Minimum Rating**, and a **Flag** and **Colour Label** you choose — optionally **Include Subfolders** — so the next action can export, copy or share just those. |
| **Show in Chili RAW** | Opens the photo's folder in Chili RAW with the photo selected. |

Ratings, flags, colour labels and keywords are written exactly the way Chili RAW writes them itself — into the file or into an XMP sidecar, following **Settings ▸ Files**.

Two things worth knowing:

- **Pass real files.** Use **Get Contents of Folder**, or anything else that hands over files on disk. Photos that arrive as data rather than as files cannot be changed, and the action tells you so instead of failing quietly.
- **Close the folder first.** If Chili RAW has photos from that folder open, every action but Find Photos and Show in Chili RAW stops and names the folder. The open window is holding its own copy of those edits and would write them back over whatever the shortcut had just done. Switch folders or quit Chili RAW, then run the shortcut again.
