---
title: "Develop"
description: "Edit RAW photos without touching the originals: tone, colour and curves, grading and LUTs, crop and lens corrections, repair, and masks."
sidebar:
  order: 5
---

Develop is Chili RAW's non-destructive editor. You work on **one photo at a time** — the photo focused in the filmstrip along the bottom — using a large live preview on the left and a Lightroom-style adjustment panel on the right. Nothing is ever written into your RAW/DNG or JPEG: every edit is held per-file and saved automatically, so you can change or reset it at any time and the original pixels stay untouched. A video clip can be graded here too, with a reduced set of controls — see “Grading a video clip” below.

## Opening Develop and showing the tools

- Switch to Develop with **⌘2**, the left sidebar, or **View ▸ Develop**. Double-clicking a photo anywhere also lands here.
- The right-hand tool panel is **collapsed by default**, so Develop opens as a fast full-screen viewer. Click the **sliders** button at the top-right to show or hide the edit tools. With the tools hidden and no edits applied, the photo renders straight from the fast preview cache.
- The column of buttons at the top-right of the photo holds every viewer control, in three groups:
  - **Show/Hide edit tools** (sliders icon) and **Info** (i — also the **I** key).
  - How you look at the photo: **Before**, **Curtain** and **Loupe** (see *Before / After, and Proof*), **Proof** (eye), and **HDR** on a display that can show it.
  - Reusing a look: **Copy Settings** (tag icon) and **Presets**.
- **Drag the panel's left edge** to make it wider or narrower (310–390 px; it starts at 322 and remembers your choice). Only the slider tracks change length — every label, value, button and swatch keeps its size and place, so a wider panel just buys you finer slider control on a big screen.

## The preview: zoom, pan, and navigation

The preview keeps keyboard focus, so these keys work as soon as you're in Develop:

| Key / gesture | Action |
|---|---|
| **↑ / ↓** | Zoom in / out |
| Scroll wheel / trackpad | Zoom |
| Drag (when zoomed) | Pan |
| **Z** | Reset zoom to Fit |
| **← / →** | Previous / next photo — wherever you last clicked, except while typing in a field |
| **I** | Toggle the floating info box |

The zoom readout at the bottom-right is also a menu: **Fit, 100%, 200%, 400%, 800%**. The info bar there shows the file name, format, dimensions, size and capture date.

## Working with the sliders

Every slider row behaves the same way. Drag the slider, type a number in the field, or use the small **up/down stepper** to nudge by a natural step. **Double-click the label or the slider** to reset that one control to its default. Temp, Tint, Vibrance and Saturation have colored tracks so you can see the direction of the change.

Readouts follow your Mac's region: where it writes decimals with a comma, a slider shows **1,5 EV** rather than 1.5 EV.

## Find a control

Under the tabs, **Find a control** finds any slider without remembering which card it is in. Press **⌘F** in Develop, or click the row, and type.

- With each letter, the cards that don't match fade away and the ones that do open, with the match marked: a few letters of a card's name (*deh* for Dehaze), a slider's name (*cla* for Clarity, in Presence), or what you want to do (*noise*, *sharpen*, *haze*, *white balance*, *grain*).
- It searches the Edit and Grading tabs together, including cards that are switched off or hidden. A card that is off shows dimmed; switch it on to use it.
- Controls in **Geometry**, **Repair** and **Masking** are listed under **In other tabs**. Click one to go there.
- **Return** opens the first match in its own tab, switched on. **Esc** clears the search and puts the panel back.

## Speed Edit

Speed Edit puts a slider under your pointer, so you can adjust without leaving the photo.

- Press **D** in the Edit tab. A label at the foot of the photo names the slider and shows its value.
- **Drag left or right anywhere on the photo** to move it. Hold **⇧** for fine steps, **⌥** for coarse ones. Double-click puts the slider back to 0.
- **,** and **.** step to the previous or next slider: Exposure, Contrast, Highlights, Shadows, Whites, Blacks, Texture, Clarity, Dehaze, Vibrance and Saturation.
- **Esc**, or leaving the Edit tab, turns it off. Each drag is one undo step.

## Taking an edit back

**⌘Z** undoes your last adjustment on the photo you are looking at, and **⇧⌘Z** puts it back. The Edit menu names what it is about to do — *Undo Exposure*, *Undo Add Radial Mask*, *Undo Crop* — so you can see what you are taking back before you take it.

One continuous drag of a slider is **one** undo, not one per twitch of the mouse; the same goes for dragging a mask, a crop handle or a curve point, and for holding a stepper down. Each photo keeps its own history, so ⌘Z never reaches into the photo you were on a minute ago, and walking down the filmstrip and back finds that photo's history where you left it.

This is a working history, not a saved one. It lasts as long as the folder is open, it is not written to the sidecar, and it starts fresh when you switch to another **version** — a step you took on one version is not something to paste onto another. For deliberate save points, use Versions; for going back further than the session, your edits are non-destructive anyway and **Reset** returns the photo to how it came out of the camera.

⌘Z belongs to the page you are on. In Develop it walks back through your adjustments to the first one you made on that photo and then stops — it will not carry on into a photo you moved to the Trash from the Grid, which would bring a photo back where you cannot see it happen. When there is nothing left to take back, Edit ▸ Undo greys out. In the Grid, ⌘Z still means *undo the last Move to Trash*, exactly as before; in Pixels it means the Pixels document.

## The scopes

Pinned above the tabs is a graph of the photo as it currently looks — everything you have done to it, exactly as it appears on screen. Five glyphs under the graph switch what it shows, and your choice is remembered.

| Glyph | Scope | What it is for |
|---|---|---|
| Overlapping humps | **RGB Overlay** | The classic photo histogram. The three channels blended, overlaps reading yellow, cyan and magenta. |
| Three stacked curves | **RGB Split** | The same three channels in separate lanes, so you can read one channel's shape without the other two lying on top of it. |
| A band with a trace | **Waveform** | Brightness **across the frame**, left to right — which no histogram can show you. A blown sky and a blown highlight look identical in a histogram and completely different here. |
| Three blocks | **RGB Parade** | The three channels side by side. The white-balance instrument: a colour cast you cannot see in an overlay is obvious the moment the channels sit next to each other. |
| A circle | **Vectorscope** | Colour without brightness. Distance from the centre is saturation, direction is hue, and the amber line is where skin tones should fall. |

Waveform and Parade are marked **75 / 50 / 25** down the left — percentages, not the 0–1023 you may know from video tools, which measures something photographs do not have.

**The ghost.** A dim outline sits under the live trace: that is the same photo with none of your edits. Drag Exposure and you watch the trace move off it, rather than having to remember where it started. Turn it off by right-clicking the scope.

**Hover the graph** for a vertical line, the tone under the pointer, and how much of the photo is darker than that point.

**Drag the histogram to move a slider.** On the Edit tab, with RGB Overlay or RGB Split showing, the graph is divided into five zones, left to right: **Blacks, Shadows, Exposure, Whites, Highlights**. Hover and the zone under the pointer lights up with the name and value of its slider; drag left or right and that slider moves with you, in the panel as well. If you have hidden the Tone section, the histogram leaves those sliders alone too. The zones sit where each slider changes the picture most, which is why Highlights, not Whites, holds the right-hand end. One drag is one undo. On a video clip there are three zones, because Shadows and Highlights do not apply to video.

**The two percentages in the graph's top corners** are how much of the photo is pure black (left) and pure white (right) — detail that no longer exists. **Click one** and those pixels are painted on the photo, so you can see *where* rather than just how much. Crushed shadows show as **blue stripes**. Blown highlights are coloured by the channels that blew: **red, green or blue** when only one did, **yellow** (red and green), **cyan** (green and blue) or **magenta** (red and blue) for two, and **white** when all three are gone. Each blown area is outlined in black where it meets the rest of the photo, so white stays visible on a white sky. A highlight blown in one channel can often be recovered; white can't. Click again to switch it off.

**Point at the photo to place it on the scope.** Move the pointer over the picture and a marker shows where that pixel sits: a tick per channel on the histogram, a horizontal rule at that brightness on the waveform and parade, a ring on the vectorscope. Its R/G/B values are printed in the corner as percentages.

This is the measurement your eye cannot make. Hover a grey card, a white wall or a backdrop on the **Vectorscope**: if the ring sits on the centre the shot is neutral, and if it does not you have a cast — your eye adapts to a cast within seconds, which is exactly why it cannot tell you. On a portrait, hover a cheek and see how far it falls from the skin-tone line.

**Faces plot separately.** If People has found faces in the photo, the **Vectorscope** dims the full frame and paints the face pixels brightly over it, against the skin-tone line. Otherwise a face is a small part of the picture and disappears into whatever the background is doing. Named or not, both count, and the cluster follows the face through a crop or a straighten.

**A bigger graph.** The chevron at the right of the glyph row — or a double-click anywhere on the graph — makes it about twice as tall, which is what the Vectorscope and Parade want when you are reading them properly rather than glancing.

Right-clicking the scope also moves the glyph row above the graph, if you prefer it there.

## The five tabs

The panel has five tabs. Each (except Edit) has a **toggle shortcut** — press once to open it, press again to jump back to Edit. These keys work only inside Develop and can be rebound in **Settings ▸ Shortcuts ▸ Develop tabs**.

| Tab | What it holds | Shortcut |
|---|---|---|
| **Edit** | White balance, tone, presence, dehaze, tone mapping, curve, colour mixer, detail, bokeh, blend, calibration | **W** (opens by default) |
| **Grading** | Film-stock looks, LUTs, film grain | **T** |
| **Geometry** | Crop, straighten, flip, transform, lens corrections | **R** |
| **Repair** | Heal, Clone, Smooth and Generative Remove | **Q** |
| **Masking** | Eleven kinds of local mask + Quick Brush | **Y** |

Two buttons sit in a footer that's visible on every tab: the amber **Export…** button and **Reset All** (which clears all edits back to neutral). You can collapse any section by clicking its header. Presets live outside the panel entirely — the aperture button at the top-right of the photo.

## Rearranging the panel

**Edit** and **Grading** carry enough sections that the order is worth having your own way round. **Drag a section by its header** to move it, or **right-click a header** for **Move to Top**, **Move Up**, **Move Down**, **Move to Bottom** and **Reset Panel Order**.

Each tab keeps its own order and both survive a relaunch. Geometry, Repair and Masking have one or two sections apiece, so there is nothing to arrange and they are unchanged.

The order is how the panel is laid out and nothing more. It touches no edit, no version and no sidecar: two photos given the same adjustments look the same whichever order you keep the sections in.

## Showing and hiding sections

**Right-click any section header** on Edit or Grading and choose **Show/Hide Sections…**. A list of both tabs' sections opens beside the panel: untick one to take it out of the panel, tick it again to bring it back where it was, or click **Show All**.

Hiding a section only tidies the panel. Its edits stay on the photo, and a hidden section whose settings aren't at their defaults on the current photo is marked **Has edits** in the list. If you hide every section on a tab, the tab shows a **Show Sections…** button in their place.

## Switching a section off

Every section on Edit and Grading has a **switch in its header**. Turn it off and the section folds away and its adjustments come off the photo, so you can see the picture without that one module rather than without the whole edit. Turn it back on and the photo gets exactly what it had: switching a section off keeps every value, it only stops them being drawn. That is the difference from hiding a section, which leaves the photo as it is.

A section you switch off stays off on the next photo too, as long as that photo has no edits in it; one you have already edited on a photo stays on there until you switch it off on that photo. **Favorites** is the one card without a switch — the LUTs switch covers whatever it picks.

## Edit tab

**Auto** *(Pro)*. **Auto** at the top of the tab sets white balance, tone and colour from the photo itself, and **Basic**, **Tone** and **Presence** each have an **Auto** of their own for just their part: Temp and Tint; Exposure, Contrast, Highlights, Shadows, Whites and Blacks; Vibrance and Saturation. It reads the photo as shot, before any Film Labor Look, and everything it sets lands in the ordinary sliders, so you can take it from there.

Press **Auto** again to go back. Each slider returns to what it held before — except one you have moved by hand since, which keeps your value. With several photos selected, Auto runs on each of them, every photo measured on its own, and one undo takes it back.

**Basic.** In Lightroom order:

- **Black & White** toggle at the top.
- **White balance:** Temp and Tint. On a RAW they start at the white the camera recorded for that photo and read as its actual Kelvin (2000…50000 K) and tint (−150…+150), so the number is right on every camera. On non-RAW files they are −100…+100 nudges, and a note reminds you they're approximate.
- **White balance presets** (RAW only): the menu beside the dropper reads **As Shot** and holds **Daylight**, **Cloudy**, **Shade**, **Tungsten**, **Fluorescent** and **Flash**. It names the preset Temp and Tint sit on, or **Custom** once you move them by hand; **As Shot** puts them back.
- **White balance picker:** the dropper beside **White Balance**. Click it — the pointer turns into a dropper over the photo — then click something that should be grey (a grey card, a white wall in shade, a concrete path), or drag a box over it, and Temp and Tint are set to make it grey. A LUT, grading or a Film Labor Look on top doesn't fool it: it reads the photo as shot. It's one undo step, it takes Basic's **Auto** off, and **Esc** cancels it until the new values land.
- **Tone:** Exposure (−5…+5 EV, in quarter-stops), Contrast, Highlights, Shadows, Whites, Blacks (each −100…+100). Negative Whites darkens only the brightest tones, so pulling back a bright sky or a coloured light leaves the shadows alone.
- **Highlight Recovery** (RAW only): a toggle plus an **Amount** slider (0…100, default 50) that reconstructs clipped highlights from the RAW's headroom.
- **Presence:** Texture, Clarity, Punch, Vibrance, Saturation (each −100…+100). **Texture** works on the finest detail (skin, fabric, foliage) and leaves edges alone; **Clarity** is mid-scale local contrast; **Punch** is the heavier, contrastier version of the same idea — reach for it when Clarity isn't enough. Texture and Clarity build up evenly across the slider, so a low setting already does a visible amount.
- **Texture Ranges and Clarity Ranges:** click the line under Texture or Clarity to open **Shadows / Midtones / Highlights** (each −100…+100). Each adds that slider's effect to one part of the tonal range, on top of the main slider, which can stay at 0. Shadows Clarity at +50 gives a dark forest depth and leaves a bright sky alone; a negative range smooths instead. The ranges blend into each other softly, split where the Color Grading wheels split at their default Blending and Balance. A dot on a closed line means one of its ranges is set.

**Dehaze.** Its own section, because it isn't a contrast slider: **Strength** (−100…+100) estimates how much haze sits in front of each part of the scene and removes (or adds) it, and **Distance** (0…100) sets how far into the scene that estimate reaches. Up to the middle it works across the whole frame; past it, the nearer part of the scene is left more and more alone, until at 100 only the distance — a misty tree line, far hills, the sky — is cleared and the foreground keeps its look. Negative Strength puts atmosphere back, and past the middle of Distance it puts it back into the distance only. Dehaze stays the same when you change Exposure, Contrast or Shadows afterwards.

**Curve.** A tone curve with **RGB** plus separate **R / G / B** channels. Click the line to add a point, drag to shape it, drag an interior point off the top or bottom to delete it. Below the graph is a **parametric** curve — four region sliders (**Highlights / Lights / Darks / Shadows**) that bend the curve *smoothly* within their tonal band instead of as a straight lift, so it never kinks. Hovering a region slider shades the stretch of the curve it reaches (widest where it bites, tapering to nothing at the ends). The three small handles under the graph move the boundaries between the four regions. The parametric layer stacks *on top of* the point curve — you can use either or both.

Under the channel buttons, **RGB curve** sets how the RGB curve meets the colour. **Equal RGB** (the default) bends red, green and blue alike, so a contrasty curve also strengthens any colour cast in the photo. **Luminance** bends brightness only and leaves the colour where it was — reach for it when an S-curve makes a warm or cool cast worse. The R / G / B curves work per channel either way.

**Refine Saturation** (0…100, default 100), under it, sets how much of the extra colour a steep Equal RGB curve adds is kept. Lower it and each colour keeps its own saturation at the curve's new brightness. It is greyed out with **Luminance**, which adds no colour to take back.

**Color Mixer (HSL).** Targeted, corrective color: eight color bands (**Red, Orange, Yellow, Green, Aqua, Blue, Purple, Magenta**) with **Hue / Saturation / Luminance** tabs — eight sliders per tab. Use it to fix a *specific* color in the photo: pull a too-loud sky's Blue Saturation down, nudge skin Hue, darken foliage Luminance. Greys are left alone, so a Luminance move on "Red" only touches actually-red pixels. (For adding a *creative* color wash to a whole tonal range, use the Color Grading wheels on the Grading tab instead.)

*As a curve.* The switch at the top of the section, **Sliders | Curve**, shows the same mixer as three curves — Hue, Saturation and Luminance, on the same tabs — with every hue from red to red across and flat through the middle meaning no change. The eight colored dots on the curve are the eight sliders: drag one up or down and its slider moves with it. Click anywhere on the curve to add a point of your own at that hue, for a color that falls between two bands — a sky between Aqua and Blue, skin between Red and Orange — and drag it wherever you like. A point only reaches as far as the points either side of it, so it changes that color and nothing else. Double-click a point you added, or drag it off the top or bottom, to remove it. The strip under the curve shows every hue, and the thinner strip below it what each becomes. While you're on the sliders, a dot on **Curve** means points have been added there. The section remembers which view you used last.

*Dragging on the photo.* Click the **target** button in the Color Mixer, then press on a colour in the photo and drag up or down: the band (or the two bands) that colour belongs to moves, in whichever tab is showing — Hue, Saturation or Luminance. On the Luminance tab, press on the sky and drag down to darken just the sky. A press on something grey does nothing. **Esc** ends it.

*B&W Mix.* With **Black & White** on in Basic, the Color Mixer becomes **B&W Mix**: eight sliders, **Red** to **Magenta**, that set how light or dark each colour turns out in grey. The **Filter** buttons along the top — **Yellow**, **Orange**, **Red**, **Green**, **Blue** — set them the way a coloured filter on the lens would: a red filter darkens a blue sky and lightens skin; green lightens foliage. **None** puts them back.

**Tone Mapping.** Sets the display tone transform. **Mode** is one of three:

- **AgX** (the default) — a hue-preserving filmic roll-off. In AgX you also get Toe (shadow roll-off), Shoulder (highlight roll-off) and Preserve Hue (0…100%, default 60). Contrast and Saturation are the ordinary Basic sliders; they feed AgX rather than having separate copies here.
- **Standard** — the Lightroom-style render: Adobe's own tone curve, applied with the camera profile you picked. Reach for it when you want a file to match what Lightroom or Camera Raw would have made of it.
- **Minimal** — no automatic tone at all. Your own adjustments still apply; what Minimal leaves out is the display curve the other two put on top.

Your Basic Contrast still applies in all three modes.

*What Minimal is for.* It is a **reference, not a look**: nothing is added, so what you see is what the decoder produced. Three reasons to reach for it.

**As the base for a film Look or a LUT.** A print emulation already contains its own curve. Run it on top of AgX's filmic shoulder and you get two filmic curves stacked — the look comes out flatter and more compressed than it was designed to be, and no amount of adjusting the Look itself fixes it. Minimal hands the Look a clean input, so it behaves the way it was built to.

**As a diagnostic baseline,** when you want to see what came off the sensor before any tone opinion — useful when you are judging a decoder setting or a camera profile and want nothing else in the way.

**As a base for your own tone,** if you would rather shape everything yourself with Curve and the Basic sliders.

*The trade.* With no automatic shoulder, blown highlights **clip hard instead of rolling off** — a bright sky can go to a flat white edge where AgX would have held gradation. That is the point of the mode, but it means highlight control is yours: use **Highlights** and **Highlight Recovery** in Basic when a frame needs it.

**AgX Primaries.** An advanced section that appears **only when Mode is AgX**. It exposes the color-science behind the look: a **Base** primaries picker (Rec2020, sRGB, P3, Adobe), per-channel **Purity** and **Rotate** for R/G/B, plus **Restore** and **Reverse** masters.

> **In general, don't change these at all.** The defaults *are* the tuned look, and 99% of the time you should leave every slider here untouched. This is a **repair panel** you reach for only to fix a specific, visible problem (see the table below) — not a routine editing panel. If nothing looks wrong, don't touch anything.

*What it's for.* Any strong tone curve compresses bright colors toward white, and saturated highlights tend to **skew hue and go neon** as they brighten — a blue sky drifting cyan, a red flower turning orange. AgX prevents this in two steps: it first **calms the colors down** before the tone curve runs (so hues stay put through the highlights), then **brings the saturation back** afterward once the danger has passed. The Primaries sliders let you tune both halves of that trick.

- **Purity (R / G / B)** — how much that color is *protected* in the highlights. Drag **right** for more protection (calmer, hue-stable brights); **left** for less (brighter but more likely to skew). This is the calm-them-down half. Reach for the channel that's misbehaving: **B** for skies, **R** for reds/oranges, **G** for foliage.
- **Restore** — overall saturation of the result (the bring-it-back half). Drag **right** for more vivid, **left** for a more muted, filmic look. Default 100%.
- **Rotate (R / G / B)** and **Reverse** — fine hue-steering controls. These matter rarely; leave them at their defaults for everyday work.
- **Base** — the working gamut the whole transform operates inside (not your export space). Wider gives the effect more room and better hue stability. **Stick with Rec2020** (the default and best all-rounder); step down to **P3** only if Rec2020's highlights ever feel too desaturated for a given image — though raising **Restore** is usually the better fix.

*Quick reference:*

| You see this | Move this slider | Direction |
|---|---|---|
| Blue sky going cyan/electric | **B Purity** | right |
| Red/orange skewing in the highlights | **R Purity** | right |
| Green foliage going weird | **G Purity** | right |
| Image looks flat / washed out | **Restore** | right |
| Colors too punchy / not filmic enough | **Restore** | left |
| Everything looks fine | *(leave it alone)* | — |

**Detail.** Capture sharpening on top, noise and detail reconstruction below the divider, and — for a JPEG or other 8-bit photo — Deband at the bottom.

- **Sharpening** (0…150), with **Radius** (0.5…3.0), **Detail** (0…100, default 25) and **Masking** (0…100). Sharpening starts at **40 on a RAW and 0 on a camera JPEG** — a JPEG was sharpened by the camera already. Masking holds the sharpening off flat areas like skies.
- **NR (Apple)** (0…100) — Apple's raw noise reduction. It only exists where Apple did the demosaic, so it disables itself (and says so) on the LibRaw and Adobe DNG SDK decode paths. On a photo Apple decodes with **RAW 9** (macOS 27, see below), colour noise is removed as the photo is decoded and cannot be turned off, so **0** means that cleanup alone and the slider adds luminance noise reduction on top.
- **AI Denoise** (0…100, Pro) — works on **every** decode path, which is why it exists. It is blended against the un-denoised render, so the slider is a real strength control; around 40 % is roughly DxO's 25–30, and past ~60 it starts smoothing skin and fine texture rather than noise. Appears once the model is downloaded in **Settings ▸ AI**, and costs a second or two per render.
- **AI Detail** (0…100, Pro) — runs the ×2 upscaling model and resamples straight back down, keeping the structure it restores and discarding the resolution it invents. **Judge it at 1:1** — at fit view you are looking at a proxy.

The two AI rows carry a violet dot: they run a model you downloaded yourself, on your own Mac.

- **Deband** (0…100) — smooths the steps an 8-bit JPEG, HEIC or PNG brings with it in a sky or any other smooth gradient. Reach for it when Shadows, Dehaze, Punch or Clarity bring steps out in a sky: with Deband on, those sliders open up a smooth gradient instead. Edges and detail with more contrast than the threshold are left alone. It appears only for 8-bit photos: a RAW, a 16-bit TIFF or PNG and a 10-bit HEIC do not arrive banded. (A photo that is not 8-bit but carries a Deband value copied from another photo shows the rows greyed out.)
  - **Radius** (8…64 px, default 24) — how far each pixel looks for the band beside it. Raise it for wide bands.
  - **Threshold** (1…8, default 3) — the largest step, in levels of the 8-bit file, that counts as banding. A bigger step is treated as an edge and kept.

A gradient that is smooth in the photo is shown smooth on the Develop canvas too, at fit and at 1:1, without faint steps.

**Vignette.** Darkens or lightens the corners on purpose, as a finishing touch. It follows your crop: the vignette is centred on the picture as you cropped and straightened it, not on the original frame — unless you move its centre. (Removing the darkening your *lens* put in the corners is a different job — that is **Lens Corrections** on the Geometry tab.)

- **Amount** (−100…+100) — negative darkens the corners, positive fades them towards white. 0 is off.
- **Midpoint** (0…100, default 50) — how far in the vignette reaches. Lower brings it in towards the centre; higher keeps it in the corners.
- **Roundness** (−100…+100) — 0 is an oval that fits the frame, +100 a circle, −100 a rounded rectangle.
- **Feather** (0…100, default 50) — how soft the transition is. 0 gives a hard edge.
- **Highlights** (0…100) — with a negative Amount, keeps bright things in the corners bright: a lamp or a window stays lit while the shadows around it darken.
- **Move Centre** — click it, then drag the pin on the photo to centre the vignette on your subject rather than the frame. A faint outline shows its reach. **Double-click** the pin to put it back in the middle.

The four sliders under Amount wait until Amount moves. The vignette isn't offered for video clips.

**Bokeh** *(Pro)*. A depth-based background blur, driven by the photo's own distance map — an optical blur, not a mask. It runs in scene-linear *before* the tone map, which is what keeps specular highlights as bright discs instead of grey smudges.

- **Analyze Depth** runs the depth model once for this photo; after that the sliders are instant. A strip shows the distance map it found.
- **Strength** (0…100) is the maximum defocus at the furthest point, as a percentage of the short edge — so what you see on the preview is what the exported file gets. 0 is off.
- **Focus Near / Focus Far** set the band that stays sharp; **Transition** sets how fast the blur grows outside it (small = a narrow plane of focus, large = a gradual falloff).
- **Pick Focus** then clicking your subject places that band for you — usually faster than the two sliders.
- **Aperture** picks the shape of the iris: round, or 5, 6 or 7 blades. A defocused point light is smeared into an image of the opening, so a 6-blade iris puts hexagons in the background. The chips draw the shape rather than naming a number.

**Motion Blur** *(Pro)*. Adds movement to a still photo.

- **Linear**, **Zoom** or **Spin**: blur along a line, out from a point (a zoom burst), or around a point.
- **Amount** (0…100) — how far things smear. 0 is off.
- **Angle** (−180…180°, Linear) — the direction of the movement.
- **Centre** (Zoom and Spin) — click **Move Centre**, then drag the pin on the photo to where the zoom or spin starts. **Reset** puts it back in the middle.
- **Depth** (0…100) — how much more near things blur than far ones, as they would from a moving car. It uses the photo's distance map: run **Analyze Depth** in the Bokeh or Fog card first.

**Fog** *(Pro)*. Fog that thickens with distance, read off the photo's own distance map, so it wraps around what is near and swallows what is far.

- **Analyze Depth**, in the card's title bar, runs the depth model once for this photo (Bokeh shares the result). The sliders work once it is done.
- **Density** (0…100) — how thick the fog is. The low end gives a light haze; past the middle, far things disappear.
- **Start** (0…100) — how far away the fog begins. 0 starts it at the camera.
- **Ground** (0…100) — keeps the fog low, thinning towards the top of the frame, for mist lying on a valley floor.
- **Warmth** (−100…+100) — from a cool blue fog to a warm golden one.
- **Brightness** (0…100, default 70) — how light the fog is.

**Blend** *(collapsed by default)*. Puts a second photo over this one as a layer. Drag a photo from the filmstrip onto the image, or add it from the panel, then set **Mode** (the usual blend modes), **Opacity**, **Scale** (50…200 %) and **X / Y Offset**. **Use layer's own edits** renders the other photo through *its* develop settings rather than raw. The blend happens after developing, so both photos arrive in the same rendering.

**Calibration.** The last card on the tab fine-tunes the camera's own colour. **Shadows Tint** (−100…+100) moves the darkest tones between green and magenta. **Red Primary**, **Green Primary** and **Blue Primary** each have a **Hue** and a **Saturation** (−100…+100) that shift every colour built from that primary — a broad, even change across the photo, where the Color Mixer works on one band.

## Grading tab — color grading, LUTs and grain

## Color grading — three-way wheels

Three color wheels — **Shadows**, **Midtones**, **Highlights** — for adding a *creative* color wash to each tonal range (teal shadows and warm highlights, the classic cinematic split), and under them a fourth, **Global**, that tints every tone at once. The **+** at the top right enlarges the wheels and stacks all four. This is the look-building counterpart to the Edit tab's Color Mixer, which is for correcting specific colors.

Each wheel works the same way:

- **Drag the puck out from the centre.** The **direction** you drag sets the **hue** you're adding; the **distance** from the centre sets the **saturation** (how strong the tint is). Centre = no tint.
- **Double-click** the wheel to recentre it (reset that range to neutral).
- Hold **⇧ Shift** while dragging for **fine control** — useful for dialling a subtle value on the small wheel.
- **The slider directly under each wheel is Luminance** (−100…+100) — it brightens or darkens *just that tonal range*. It is **not** saturation (saturation lives on the wheel itself).

Below the three wheels:

- **Blending** (0…100, default 50) — how softly the Shadows / Midtones / Highlights ranges hand off to each other. Higher blends them more gradually; lower makes the split more distinct.
- **Balance** (−100…+100) — shifts where the split between ranges falls. Positive pushes it toward the highlights (the Highlights wheel reaches further down into the midtones); negative toward the shadows.
- **Toner** — with **Black & White** on, a row of toners tints the print the way a toner bath does: **Sepia** (warm brown), **Selenium** (a slight cool purple-black in the shadows), **Gold** (blue-black shadows), **Platinum** (a soft warm neutral) and **Cyanotype** (blue throughout). A toner only sets the wheels, so you can adjust it from there. **None** gives a neutral print.

- **LUTs.** Click **Choose LUT** to pick from a folder of your own `.cube` LUTs (with subfolders as submenus), or **Choose LUT Folder…** to link one. **Import .cube…** copies LUT files into Chili RAW's own library, where they appear under **Imported**. You can also link a LUT folder up front in **Settings ▸ Film LUTs ▸ LUT folder** (scanned recursively).
- **Strength** (0…100%, default 100) blends the LUT over the graded image — dial it down to mix the look with your straight develop. 0 is off.

## Grain — physically-based film grain

Adds real film grain, modelled on how silver-halide crystals actually develop rather than by laying a noise texture over the picture. That model is why the grain **clumps** like film instead of looking like flat digital speckle, and why its visibility follows the exposure on its own (see *Amount* below) with no curve to tune.

**On the photo.** Grain shows on the canvas while you edit, as strong as the full-size exported file's grain looks at the size you are viewing; at 1:1 it is the file's own grain. **Grain is baked into your photo on export**, in any format. It sits under any Pixels overlays (a frame or datestamp stays clean).

**The preview strip.** At the top of the Grain section is a small dark-to-light ramp — shadows on the left, highlights on the right — with the current grain at full (1:1) size, so you can judge its character without zooming in.

Watch the strip as you drag a slider: grain is strongest through the **mid-greys** (the centre of the ramp) and naturally **fades out toward pure black and pure white** at the two ends. That mid-tone peak with clean shadows and highlights is the hallmark of real grain — if you see it in the strip, the effect is working correctly.

**The sliders:**

- **Amount** (0–100%, default **0 = off**) — overall grain strength, blended over the ungrained image. Leave it at 0 and grain is completely off (and costs nothing). Turning it up is what switches grain on; the first time you do, Chili RAW assigns a random **Seed** (below) so your photo gets its own grain pattern.
- **Size** (100–6400 **ISO**) — the main character control, labelled in **film-speed (ISO)** because that is how photographers think about grain: a fast film has bigger, more visible grain. So higher ISO here = **coarser, chunkier** grain; lower ISO = **finer, tighter** grain. It is a familiar stand-in for the underlying grain radius — ISO 100 is very fine, ISO 6400 is heavy. The slider is spaced by stops (each doubling of ISO is an equal drag), like the Kelvin white-balance slider.
- **Variation** (0–60%, default **30%**) — how much the individual grains vary in size. At **0%** every grain is identical, which reads mechanical and slightly digital; a little variation (the default 30%) makes it look natural and organic. It changes the *character*, not the overall size.
- **Softness** (0.4–1.5 px, default **0.8**) — how sharp or diffuse each grain is, simulating the optical blur of the print/scan. Higher = softer and subtler; lower = crisper and more defined.
- **Seed** — the random number that fixes *this* photo's exact grain pattern. Film grain is placed by a random process (that's what makes it clump like real film instead of a repeating texture), and the seed is what drives that randomness. It does three things:
  - **Reproducibility.** Same seed + same settings = exactly the same grain, every time. It's saved with your edit, so the preview strip matches the export and re-exporting never rolls a different pattern.
  - **Per-photo uniqueness.** Each image gets its own seed (assigned the moment you first turn grain on), so two photos don't end up with the identical grain layout.
  - **Re-roll.** The button shuffles to a *different* pattern with the *same* character — same Size, Variation and Softness. Think of Amount/Size/Variation/Softness as choosing *what kind* of grain, and the seed as *this particular* sprinkling of it. Use Re-roll if the grain happens to clump somewhere it matters (a speckle on an eye, a cluster in smooth sky) until it lands nicely.

  You rarely touch the seed directly — that's why it's a readout with a Re-roll button rather than a slider.

**Presets.** **Fine / Medium / Coarse** set Size and Variation to sensible starting points (roughly ISO 200 / 800 / 3200). They deliberately leave **Amount** alone, so tapping a preset never silently switches grain on — you still raise Amount to enable it.

Tip: dial Amount up first to see grain in the strip, then set the character with Size and Variation, and use Softness to taste. The Size/Variation/Softness sliders are dimmed while Amount is 0, since they have nothing to act on.

## Geometry tab — crop, straighten, transform, lens corrections

Opening this tab shows the whole frame with the crop overlay so you can reframe; leaving it commits the crop so the other tabs render just the cropped area.

**Crop & Straighten.**
- **Crop / Done** toggles the crop overlay. Drag the corner handles to resize, drag inside to reposition; rule-of-thirds guides help you place the frame.
- **Reset** clears all geometry (crop, straighten, flips and transform). **Flip H** and **Flip V** mirror the frame.
- Aspect pills — **Free, 1:1, 3:2, 4:3, 16:9** — plus a **Portrait / Landscape** toggle to flip the ratio's orientation.
- **As Shot.** A RAW shot with the camera set to 16:9, 1:1 or another ratio still holds the whole sensor, and opens cropped to the ratio you shot at. That crop is only where it starts, not an edit: drag it out to the edges, or pick **Free**, for the whole frame, and **As Shot** (it appears on such photos) puts it back. The photo counts as unedited until you change it. To open every RAW at the full sensor frame instead, turn off **Open RAW files at the aspect ratio set in the camera** in Settings.
- **Angle** slider: −15…+15°, in 0.1° steps. The **Auto** pill beside it runs Vision horizon detection and straightens the shot automatically (it tells you if it can't find a horizon).

**Transform.** **Upright**, at the top, stands a photo's lines up for you and writes the result into **Vertical**, **Horizontal** and **Rotate**, which stay yours to adjust:

- **Auto** — as much as the photo supports: its verticals upright, and its horizontals level where they need only a little.
- **Level** — turned level, nothing else.
- **Vertical** — verticals upright and parallel, and turned level.
- **Full** — verticals upright and horizontals level.
- **Off** — Vertical, Horizontal and Rotate back to 0. The **Angle** slider above is left as it is.

A photo with no lines to stand up is left as it is, and a message says so.

Below Upright: Vertical and Horizontal keystone correction (−100…+100), Rotate (−15…+15°), Aspect stretch (−100…+100), Scale (50…150%, default 100), and X/Y Offset (−100…+100). A strong Vertical or Horizontal correction leaves empty wedges at the corners: **Constrain** crops them away, and **Fill edges** (Pro; needs the Generative Remove model) fills them with more of the picture instead, keeping the whole frame — one or the other. A photo with filled edges shows and exports without HDR highlights.

**Lens Corrections.** Profile-based correction for the lens's own distortion, vignetting and colour fringing. It is **off until you turn it on** — tick **Enable Profile Corrections**.

- A status line under the tick always says what is happening: the lens it matched and where the profile came from (*"Matched FE 40mm F2.5 G · camera (Sony)"*), or why it can't correct — a zoom with no focal length recorded, no measured profile for that lens, no measurements at those settings, or a file that carries no built-in data.
- **Source** picks where the numbers come from. **Automatic** (the default) prefers the correction tables your camera wrote into the file and falls back to Lensfun; **Camera (built-in)** and **Lensfun profile** force one or the other, so you can compare the two on the same photo.
- The **lens picker** below it matches automatically, or you can name the lens yourself when the match is wrong or missing.
- **Distortion**, **Fringing** and **Vignetting** set how much of the profile to apply, one axis at a time. All three start at full, so ticking the box applies the profile as measured, the way Lightroom does. Pull one back toward 0 to apply less of that axis, or push past 1 to overdo it. **0 is exactly off** for each — the amount scales how far the correction departs from doing nothing, so a slider at 0 is bit-for-bit the uncorrected frame. Vignetting is the one people most often want less of, since corner darkening is sometimes the point.
- **Remove Chromatic Aberration** — a tick of its own, with or without a profile. It measures the red and blue edges the lens leaves toward the corners from the photo itself and lines them up. A line under it says whether it measured this photo, or found too few clear edges to measure, in which case nothing is corrected.
- **Manual** — Distortion, Vignetting and **Red/Blue Fringe** (formerly Defringe) by hand, for a lens nobody has measured, or when you want a correction the profile doesn't give you. A manual slider works *on top of* whatever your camera already corrected: reaching for one with **Enable Profile Corrections** switched off leaves the file's own built-in correction in place. A profile is the other way round — it replaces that built-in correction rather than stacking on it, so the frame is never corrected twice.
- **The frame is filled for you.** Straightening a bent frame pulls the picture in from the edges, which on its own would leave a thin empty border all the way round. Chili RAW zooms the corrected frame by exactly enough to cover that — the same thing Lightroom does quietly when you tick its profile corrections — so you never see a black edge and never have to crop one off. It is only ever as much zoom as the gap needs: a lens whose correction leaves no gap is not zoomed at all, and on a wide prime that does need it the cost is a sliver of the outermost edge, around 2–3%. Heal spots, Generative Remove regions and the detected masks move with it; the three masks you draw by hand — Radial, Linear and Brush — stay where you drew them, exactly as they already do when you switch the correction on or off. (The **Constrain** box under Transform is a different tool, for the empty wedges that Vertical, Horizontal and Rotate open up.)

**Fringes.** Purple and green fringes along high-contrast edges — branches against a bright sky — are something no profile corrects. **Purple Amount** and **Green Amount** (0…20) remove them, and **Purple Hue** and **Green Hue** (−100…+100) choose which colours count as a fringe: purples toward blue or toward magenta, greens toward yellow or toward cyan.

The Lensfun database is bundled with the app and read at runtime; nothing is downloaded and nothing is sent anywhere.

Correcting a lens moves the photo, so anything pinned to it moves too — see **Masks and Lens Corrections** in the Masking section for which masks follow and which do not.


## Repair tab — dust, spots & Generative Remove

Four modes, picked with the tiles at the top of the panel. The panel itself stays quiet — this is where the modes are explained.

A **violet glyph** marks the mode that runs a downloaded AI model (Generative Remove); the grey ones — Heal, Clone and Smooth — work from the photo's own pixels and need no download. It's the same colour code as the Masking tiles — violet for a model you downloaded in **Settings ▸ AI**, teal for one macOS ships, grey for what you do by hand.

**Heal.** Set the spot **Size**, then click a dust spot on the photo. A circle is placed, and a second, dashed circle marks where the clean pixels come from — chosen from nearby ground that matches the surroundings, not simply the patch beside the spot. The patch is blended in, so the surrounding tone and colour carry across the join, in deep shadows and bright highlights too. Click a placed circle again to remove it. **Feather** (default 35%) sets how soft that join is.

**Clone.** Places the same pair of circles, but copies the source pixels straight in with no blending — the right choice when the area around the spot isn't smooth enough for Heal to fake. **Drag the dashed circle** to choose exactly what gets copied.

**Paint along a line.** With this switch on, under **Feather**, drag along a wire or a hair to heal or clone it in one stroke — the line is covered with circles, each with its own source. A click still places one circle.

**Visualize Spots** turns the photo into a high-pass grey map where sensor dust stands out from the picture — the fastest way to find spots you'd never see on the image itself. **Amount** controls how hard that map is pushed. Turn it off to judge the result.

**Detect Spots** (under **Detect**) finds dust for you. It *proposes* and never heals: candidates appear as dashed rings, and you click one to accept it or ⌥-click to dismiss it — **Accept All** and **Dismiss** handle the whole set, and **Remove All** (Pro, with the Generative Remove model) removes every detected spot with Generative Remove instead of healing it — the better choice on texture, where a heal copies a pattern from beside the spot. The spots become one removal row you can switch off or delete. **Sensitivity** (default 50) trades misses for false alarms. Detection corroborates each candidate against the neighbouring frames of the same session, since real sensor dust holds its position on the sensor and everything it gets confused with does not; the report line says how many candidates that check removed.

Heal and Clone work whatever crop, straighten, rotation or transform the photo carries. The circles are still *stored* on the uncropped frame — so a crop you apply later moves them with the picture instead of sliding them off — but you place them on the photo as you see it.

**Smooth** *(Pro)*. Paint over skin to even out its tone while keeping its pores and texture. It shares its brush **Size** with Generative Remove. Each painted area becomes a **Region** row with its own **Smooth** (0…100, default 60) — how far the tone is evened out — and **Keep Texture** (0…100, default 100) — how much of the fine detail stays. A region can be switched **On/Off** or **Delete**d; hover a row to light it up on the photo. **Show Regions** reveals the paint, and **Clear All** drops every region.

**Generative Remove** (Pro; needs the model downloaded in **Settings ▸ AI**) removes whole objects rather than specks. Paint over what you want gone and the background is rebuilt when you release. You can also **remove something you have already selected**: outline it with the Masking tab's Object tool (or use a Subject, Sky, Person or Depth mask you already have), then choose **Generative Remove** from that mask's menu — no painting over a thing the app had already outlined. The selection is copied into the removal, so retuning or deleting the mask afterwards leaves the removal alone. Big removals reconstruct at a higher resolution than small ones, so a large object against a treeline comes back as foliage rather than a smear. A long stroke along a wire or a power line is rebuilt along its whole length; across the full frame that takes a few seconds. It continues the surroundings inward — it can't recover what was actually hidden, and there's no prompt: it makes things disappear, it doesn't add new ones. Each painted area becomes a **Region** row that can be switched **On/Off** or **Delete**d on its own; hover a row to light that region up on the photo, and paint over it again to extend it. **Show Regions** reveals the paint (it's hidden by default so you can judge the result), and **Clear All** drops every region. You can paint on a photo however it is cropped, straightened, rotated, flipped, transformed or lens-corrected: the removal lands where you painted it, and moves with the picture if you change those later. A photo exported with a removal in it says so in its metadata, with the standard “edited with generative AI” label.

**Best** (Pro; needs the *Generative Remove (Best) and Extend* model from **Settings ▸ AI** and a Mac with 16 GB of memory) redraws a region with a much larger model. The background keeps the layout LaMa gave it but gains real detail — field edges, hedges, rows of vines — where LaMa leaves a soft wash, which matters most on big removals. Press **Best** on a region's row: it shows LaMa's result at once, and the redraw replaces it a few seconds later. **Again** draws it once more, differently. The redraw is saved in a hidden folder next to the photo, so it is made once rather than on every render; change something it depends on, such as the white balance or another removal, and it is drawn again. A long thin stroke stays with LaMa, which handles it well.

The bottom line of the panel counts what this photo carries — *"3 repairs on this photo"* — with **Clear All** beside it. Repairs live in the photo's sidecar, so the original file is never touched.

## Masking tab — local adjustments

Masks let you push an adjustment into just part of the frame. The tiles at the top of the panel add one. Their colour says who produces the selection: **teal** for the AI built into macOS, **violet** for a model you downloaded in **Settings ▸ AI**, and plain grey for the ones you drive yourself.

Every mask is Free except **Sky**, **Object** and **Depth**, and the face parts of a **Person** mask, which are Pro.

*Detected — the app finds it for you:*

| Tile | Selects | Marking |
|---|---|---|
| **Subject** | The main subject | teal (macOS) |
| **Person** | Everyone in the frame, or only the people you pick; a downloaded model can split a person into face, hair, skin and clothing parts *(Pro)* | teal (macOS) |
| **Background** | Everything that isn't the subject | teal (macOS) |
| **Sky** *(Pro)* | The sky, tuned side by side against Lightroom | violet (model) |
| **Object** *(Pro)* | Click a thing and it is outlined (SAM 2) | violet (model) |
| **Depth** *(Pro)* | A slice of the scene by distance — near, far, or a band in between | violet (model) |

*Computed — from the pixels, no model:*

- **Color** — click colours in the photo to sample them; the mask is every pixel like them. **Refine** widens or tightens the match.
- **Luminance** — a brightness range, set with a min/max pair: highlights only, shadows only, the midtones between.
- **Wand** — click a spot and the mask floods outward from it. **Tolerance** sets how far it spreads, and it can be held to the contiguous region or run over the whole frame.

*Drawn — you place it:*

- **Radial** — an ellipse. Drag it to move; the four side dots resize it.
- **Linear** — a gradient. Drag the two end points to set it; drag the middle to move the whole thing.
- **Brush** — paint coverage directly on the photo. The circle cursor shows the brush size; painted strokes stay faintly visible. Turn **Flow** down to build an area up gradually, stroke by stroke. With **Match Color** on, a stroke only takes on colours like the one under the brush where it starts: paint across the sky and the branches in front of it stay out.

**Masks can be combined.** Every mask starts as one part, and the **+ Add** / **− Subtract** row under it adds another of *any* kind to the same mask: Sky **minus** a Brush stroke over the mountain, Subject **intersected with** a Luminance range so only the lit half of a face is touched. Each part carries its own row, can be deleted on its own, and clicking a part's operator changes how it combines (**Add**, **Subtract**, **Intersect**).

**A Person mask can pick who.** With two to four people in the photo, a Person mask lists them under **People**: **Everyone**, then one button per person from left to right. Someone you have named in the People view shows by name; the rest are numbered. Click people to narrow the mask to them, and **Everyone** to widen it again. The face parts work with it, so the mask can be one person's lips rather than everyone's. **One Mask per Person** replaces the mask with one mask for each person it covers, with the same parts and adjustments, each named after who it covers — lift one face, cool another. Where people stand very close the app can take two of them for one, and their button then carries both names. With more than four people there is no list, and the mask covers everyone.

**Masks and Lens Corrections.** The detected masks — Subject, Person, Background, Sky, Object, Depth — bend with the picture when you switch **Lens Corrections** on, so a selection stays on the thing it selected. So do Color, Luminance and Wand, which are read from the pixels each time. The three you draw yourself — Radial, Linear and Brush — are placed on the photo as it looks while you draw, exactly like a crop: turning Lens Corrections on or off afterwards moves the picture under them. Draw them after you have settled the correction, or nudge them if you change it.

**Masks are named.** Each one is numbered as you make it — *Radial Mask 1*, *Radial Mask 2* — so two of a kind are never the same row twice. Open a mask and type over the name at the top to call it what it actually is; clear the name and it goes back to reading by type. Masks made before names existed read by type until you give them one.

**Every row shows what it selects.** Each mask in the list carries a small map of the frame with its own coverage lit up, in the same colour as the coverage overlay — so two radials in different corners are told apart at a glance, and a Sky mask never looks like a Subject mask. The map follows the mask: move a radial, repaint a brush or crop the photo and it redraws.

**Duplicating a mask.** Right-click one in the list for **Duplicate** and **Duplicate Inverted**. Both put the copy directly below the original with the same shape, the same adjustments and — for a detected mask — the same selection, copied rather than detected a second time. **Duplicate Inverted** flips which side is affected, which is the quick way to an inside/outside pair: one radial over the face, its inverted twin on everything else, each with its own exposure.

Click a mask in the list to select it (× deletes it). The selected mask's covered area is shown as a colored **coverage overlay** — the tint color is set in **Settings ▸ General ▸ Develop ▸ Mask overlay color** (Blue, Red, Yellow or Green; Blue is the default).

The coverage tint is a *targeting aid*: it shows while the mask is still empty, then **disappears the moment you make any adjustment**, so it never covers the edit you're trying to judge. Moving or resizing the mask keeps the tint (its outline and handles stay on screen regardless); resetting the mask's sliders back to zero brings it back. To re-check coverage on a mask you've already adjusted, **hold `O`** — the tint reappears while the key is held and fades again when you release it.

Each selected mask has its own controls:

- Radial / Linear: **Feather** (0…100%, default 50).
- Brush: **Size** (1…25%, default 6; `[` and `]` step it), **Hardness** (0…100%, default 50), **Flow** and **Strength** (1…100%, default 100), an **Erase** toggle, **Clear**, and **Match Color**. **Flow** is how much one stroke adds: at 20%, the first stroke over an area covers it 20%, and every stroke you paint over it again adds another 20% — five make it full. **Strength** is as far as a stroke can go, however often it is painted over. Erase works the same way in reverse, and each stroke keeps the Flow and Strength it was painted with. Strokes below 100% show as the coverage overlay rather than as a painted band, since the overlay is what shows how far they have built up. With Match Color on, a cross in the cursor marks where each stroke reads its colour, the coverage overlay shows what the stroke is taking while you paint, and **Tolerance** (0…100, default 50) widens or tightens the match — for strokes already painted too. Erasing obeys it as well, removing only the matching colour. The match follows the photo, so a stroke keeps its selection when you change exposure or white balance afterwards. With a graphics tablet, the brush follows **pen pressure**: a lighter touch paints a thinner stroke.
- Color: the sampled swatches, plus **Refine**. Luminance: the **min / max** brightness pair, plus **Feather**. Wand: **Tolerance** and a contiguous toggle.
- Detected masks (Sky, Object, Person): **Feather** softens the boundary, and **Edge** (−100…+100%, default 0) moves it — negative pulls the mask *in*, positive pushes it *out*. They fix different halves of a bad edge: Feather alone leaves a halo where the detection cut wide, Edge alone leaves a hard line. Small values do the work; ±100% is about 2% of the frame's short side. **Subject** and **Background** masks have Edge only — their detected edge is already fine-grained and is left as the model drew it. **Depth** has **Softness** instead, which widens the falloff at both ends of its distance band.
- **Invert** flips which side of the mask is affected.
- **Refine Edges** (0…100, default 0), for every kind of mask, fits the mask's edge to the outlines in the photo nearby — a brush stroke, a gradient or a colour selection snaps to the edge of a roof or a face. Higher values reach further. It works on the whole mask, whichever part is selected.
- **Quick adjust** sets the sliders below in one click: **None**, **Dodge**, **Burn**, **Polarize**, **Saturate**, **Contrast**, **Clarity** and **Warm**. **Save…** keeps the mask's current adjustments under a name, and the saved effect joins the row on every mask, in every photo; saving under a name you already use updates it. Right-click a saved effect and choose **Delete Effect** to remove it.
- **Amount** (0…100%, default 100) fades everything the mask does at once, without moving each slider.
- Local adjustments applied inside the mask: Exposure (−3…+3 EV), Contrast, Highlights, Shadows, Whites, Blacks, Saturation, Temp, Tint, Texture, Clarity and **Sharpness** (each −100…+100; Sharpness sharpens above 0 and softens below), then **Noise** (0…100), which smooths noise in skin or a dark sky, and **Moiré** (0…100), which removes false colour from fine patterns such as fabric or a distant roof. **Dehaze** (Strength + Distance) is the same module as the Edit tab's.

**Quick Brush** is a row of one-click tools that create a brush mask already loaded with an adjustment — just pick one and start painting:

| Tool | What it does |
|---|---|
| **Dodge** | Brightens (+0.5 EV) |
| **Burn** | Darkens (−0.5 EV) |
| **Polarize** | Deepens skies (contrast + saturation + clarity) |
| **Saturate** | Boosts saturation |
| **Contrast** | Adds punch |
| **Clarity** | Adds local contrast / texture |
| **Warm** | Warms the color temperature |

## Versions

A photo can carry several **versions** — separate sets of develop settings for the same file, the way DaVinci and Lightroom's virtual copies do it. Nothing is copied on disk; a version is just another set of numbers in the sidecar.

The **version chip** sits in the Develop toolbar above the photo (it also has a **Versions ▸** submenu in the grid's right-click menu):

- **Pick a version** from the list to make it live — the canvas changes to that version's edit immediately.
- **Create New Version** copies the current edit into a fresh one, so you branch rather than start over.
- **Rename “…”** and **Delete “…”** act on the active version. The last one can't be deleted.
- **Compare Versions…** opens them side by side, with zoom and pan synced ([chapter 3](/manual/loupe-and-viewer/)). **Esc** brings you back.

A **Film Labor Look belongs to the version that owns it**, like every other edit: put a Look on version 2 and version 1 is still your unfilmed photograph, Compare Versions draws each pane with its own film, and deleting a version takes its Look with it. Grid tiles carrying more than one version show a small versions mark in the corner — and **Filter ▸ More than one edit version** finds them.

## Before / After, and Proof

- Three ways to see the untouched photo, all off in crop mode. Each has a key and a button in the column at the top-right of the photo:
  - **\\** flips the whole frame to the original (Lightroom muscle memory).
  - **⇧\\** (**|**) draws a **curtain** — before on one side of a wipe, after on the other.
  - **B** brings up a **before/after loupe** — a circle over the canvas showing the original underneath. **=** and **−** (or the wheel, or the on-screen ± buttons) resize it.

  Each key toggles: press it again to go back to your edit.
- **⌥P** enters **Proof**. The canvas is rendered through an **export recipe** — the output size, the AI upscale and the output sharpening exactly as the file will be written — so you judge a 2048 px web JPEG at actual size instead of guessing. A bar along the top carries the recipe and an **Actual size** button (one output pixel per screen pixel), and the sharpening level can be switched right there. Leave with **⌥P** or **Esc**.

## HDR photos

Many photos carry **HDR**: most recent iPhone photos, and HEIC or JPEG files saved as HDR by other apps. The filmstrip and the Info panel mark them **HDR**. On a display that can show HDR, the **HDR** button in the controls at the top right of the photo shows their highlights — the sun, reflections, a bright sky — brighter than white, the way Photos and Preview show them.

- The button appears only on a display that can show HDR, and stays on or off from photo to photo.
- **RAW files show HDR too**, on the Standard and Minimal looks: highlights the look would otherwise squeeze into white — a bright sky, reflections, lights — go brighter. Standard keeps its gentle top, so its brightest highlights stay softer than Minimal's. RAW files carry no HDR mark, since every RAW can show it.
- The bright highlights follow your edits, your crop and your rotation. Something you heal or remove with Generative Remove stops glowing along with it.
- Photos without HDR, RAW files on the AgX look, photos with a Film Labor Look and double exposures show as usual. A print is never brighter than its paper, so a Look has no HDR by design.
- Before / After, Proof, Masking and Heal show the standard picture.
- The histogram and the clipping warnings count highlights shown brighter than white as clipped.
- When you turn HDR on, and after you change the display's brightness, the photo takes a moment to catch up.

## A second window for a second display

**Window ▸ Second Display** opens the photo in a window of its own — put it on a second screen and keep the panel on the first. In Develop it follows your edits as you make them; in the grid it shows the photo you have selected. It has its own zoom and pan, fit to the window to start with, and it remembers its size and place.

## Editing several photos at once (Auto Sync)

Select a batch in the filmstrip (⌘-click and ⇧-click work there, and your selection survives moving between photos with the arrow keys), then turn on the **Auto Sync** switch in the panel footer. Moving one control now moves it on every selected photo, live.

- It syncs **the control you touched**, not the whole panel — nudge Contrast and a photo sitting at Exposure +1.0 keeps its exposure.
- It covers the Edit and Grading tabs, plus aspect ratio, rotation and flips on Crop. **Masking and Heal never sync** — that's per-photo work.
- White balance syncs the **temperature you see**, not the raw offset, so photos that were shot at different Kelvin end up matching. JPEGs in a RAW selection are skipped and reported: they have no as-shot value to work from.
- One **undo** covers the whole batch (**Photo ▸ Undo…**), and Auto Sync never survives leaving the page.
- **Photo ▸ Auto Level Selected** straightens a whole selection, measuring each photo on its own. Photos with no clear level reference are left alone rather than guessed at, and counted: *“Leveled 34 of 50 · 16 had no level reference.”*

## Process — an answer for each photo

Lift & Stamp copies one photo's answer onto every photo. **Process** works out an answer for each photo: the faces, the subject, the sky or the dust are found in that photo itself. It acts on the selection, or on the photo in focus when nothing is selected, and leaves videos out.

Open it from the **Process** pill in the Grid's action row, beside **Lift** and **Stamp**, from **Photo ▸ Process**, or from **Process** on the right-click menu. All three list the same steps:

| Section | Steps |
|---|---|
| **Tone & Colour** *(Pro)* | **Auto Tone**, **Auto White Balance**, **Auto Presence**, **Expose for Faces** (tone set from the faces in each photo), **Match Colours…** |
| **Framing** | **Auto Level**, **Crop to Subject…**, **Crop to Faces…**, **Same Subject Size…** (the subject fills the same share of every photo) |
| **Masks** *(Pro)* | **Recompute Masks per Photo** (the lifted photo's masks, found again in each photo — lift a photo with masks first), **Add Sky Mask…**, **Add Subject Mask…** |
| **Repair** *(Pro)* | **Remove Dust…** (sensor dust, checked against the rest of the shoot) |

- A step without **…** runs at once. A step with one opens a dialog first: the crop's **Shape** and **Room around it** (or how much the **Subject fills**), the adjustment a mask carries, dust **Sensitivity**, or the photo to match and its **Strength**. The reference defaults to the photo in focus and is left out of the photos matched. **Run on n photos** starts it.
- It runs in the background, in the **Jobs** panel. A photo where a step finds nothing — no face, no sky — is left as it was, and its row says why.
- **Crops, masks and dust stop for a review** before anything is written: each photo before and after (for dust, the whole frame with the spots circled), each with a tick. **Apply to n photos** writes the ticked ones; **Cancel** writes nothing. A photo edited after it was measured is left as it is.
- Each run is one undo (**Photo ▸ Undo…**).

**Chains** *(Pro)*. **New Chain…**, at the bottom of the Process list, saves several steps under a name. A chain holds one exposure step at most (Auto Tone, Expose for Faces or Match Colours) and one crop; Match Colours sets white balance and saturation itself, so it takes the place of Auto White Balance and Auto Presence. A chain runs its steps in the develop pipeline's own order, and stops for a review when one of them needs it. Saved chains sit at the top of the Process list. In the pill's list, right-click a chain to **Edit…**, **Export…** or **Delete** it; **Import Chain…** brings in one someone sent you.

**The sentence box.** On macOS 26 and later, with Apple Intelligence on, the step dialogs and the chain editor open with a sentence box. Type what you want — *“4:5 with a bit of room”*, *“darker and a little cooler”* — and **Fill In** sets the controls from it. Nothing runs until you press **Run** or **Save Chain**, so you can check what it understood first.

## Match Colours *(Pro)*

**Photo ▸ Match Colours…** sets the photo's sliders so it takes on the colours of another image — a frame from the same shoot that you've already edited, or any picture whose look you want.

- Pick the reference by clicking a photo in the window's strip, dropping one on the **Reference** well (from the filmstrip or the Finder), or with **Choose File…** for an image outside the catalogue.
- It moves the controls you would have moved yourself: white balance, **Exposure**, **Contrast**, **Saturation**, the three colour-grading wheels, and the saturation and luminance of each colour-mixer band. Nothing is baked in — after **Apply** every value is an ordinary slider you can pull back.
- It adds to the edit the photo already has, so matching a photo to itself changes nothing.
- **Strength** takes part of the match; the preview follows as you drag.
- A photo from the catalogue is matched as it looks in the grid, its edits and Film Labor Look included. Two very different scenes can take a strong match — lower Strength until it sits right.
- **Apply** is one undo step.

## Grading a video clip

A clip opens in Develop like a photo, with the controls that survive frame-to-frame: white balance, exposure and the tone sliders, curve, colour mixer, tone mapping, LUTs, colour grading, and crop. What's absent is absent on purpose — Highlights and Shadows, Texture / Clarity / Punch / Dehaze, sharpening, noise reduction, every AI stage, grain, bokeh and blend layers are whole-frame or per-render passes that boil or crawl in motion. Export writes a graded clip: pick the **Codec** and **Container** in the export dialog, and the grade is applied frame by frame at the clip's own resolution. The exported clip carries the clip's keywords, title, caption, rating and location where Lightroom, Photos and the Finder look for them; with **Write GPS coordinates** off, every location is taken out.

## Presets and Lift & Stamp

Two ways to reuse a look:

- **Presets** (the aperture button, top-right of the photo, next to Lift & Stamp). Click a saved preset to apply it to the selection, × to delete one, or **Save current as preset…** to save the current photo's look.
  - **Saving** opens a window with a name, a category and the same tick list as Copy Settings (below), Edit and Grading side by side. Tick exactly what the preset carries — whole groups, or single sliders inside them. It starts with **White Balance and Exposure off**, so a look preset leaves each photo's colour temperature and brightness alone; tick them if you want them. The line above the ticks counts what the preset carries and names what it skips.
  - **Crop – aspect ratio only**, under Geometry, saves the ratio of the current photo's crop (say 4:5). Applied, it crops each photo to that ratio, centred on the photo itself — portrait or landscape. It's off unless you tick it, and only available when the photo is cropped. A preset never carries a crop's exact position, straighten, transform, masks, ratings or GPS: those belong to one photo.
  - **Categories.** Presets are listed under their category. Right-click a preset to **Apply**, **Change What It Carries…** (the same window, for a preset you already have), **Move to** another category or a **New Category…**, **Rename…** or **Delete**. Right-click a category heading to rename or remove it — removing keeps its presets, which move to Uncategorised. Each row notes what the preset carries, so you know before you click.
  - Presets saved before the tick list existed carry everything, exactly as they always did, until you change them.
  - **Amount.** After you apply a preset, a row with its name and an **Amount** slider (0…100%, default 100) appears under the Develop tabs. Turn it down to take the preset part of the way, from 100 (the preset as saved) toward 0 (the photo as it was), on every photo it was applied to that you have not edited since. The row goes once you change the photo another way, or with its **×**. ⌘Z still takes the preset off altogether.
  - **Presets as files.** **Export Presets…** at the top of the list writes all your presets to one file, to keep or to give to someone; **Import Presets…** adds the presets from such a file to yours. Importing never replaces a preset you have, and a preset already there is not added twice.
  - **Camera presets.** Right-click a preset and choose **Use as Camera Preset for** your camera (the camera the photo on screen was shot with). From then on, each photo from that camera opens with the preset the first time you develop it, as one step you can undo. Photos you have already edited are never changed, and a photo you reset or undo stays that way. For photos in the Grid, right-click ▸ **Apply Camera Preset**: each photo gets its own camera's preset, and you're asked before any with edits are changed. **Settings → General → Develop** lists your camera presets and removes them.
- **Copy Settings** (the tag button, top-right). It opens the centred dialog listing exactly what carries over, in four columns — Edit, Grading, Geometry, Metadata. The look is ticked on by default; crop, transform, masks and metadata are off. **⌘C** copies the current photo, raising that dialog the first time in a folder, and **⌘V** stamps it onto the selection. **⌘⇧C** and the tag button bring the dialog back without re-lifting. See [Lift & Stamp](#6-lift--stamp) for every tick.

**Reset.** Use **Reset All** in the footer to clear everything, the Geometry tab's **Reset** for just crop/straighten/flip/transform, or double-click any single slider to reset that control. **Photo ▸ Reset Edits…** (also on the right-click menu) puts the selected photos, or the one in focus, back to how they opened; a photo that opened with a camera preset goes back to that preset. Only the active version is reset: ratings, keywords, location, other versions, Film Labor Looks and Pixels layers stay. It asks first, and one undo (⌘Z) takes it back.

## Export

Click **Export…** (in the footer, on any tab — in the Pixels inspector's footer, and in the Lightbox's top bar) to open the export dialog. Export renders the developed image at full resolution and can process a **batch** — your current selection, or the focused photo if nothing is selected.

| Setting | Options |
|---|---|
| **Preset** | Save the whole dialog as a named recipe — **Save Current as Preset…**, then Update / Rename / Delete. Proof uses the selected one. **Set as Favourite 1 / 2** puts the selected preset on **⌘E** / **⇧⌘E** — see below. |
| **Format** | JPEG (jpegli), JPEG XL, HEIC, PNG · 16-bit, TIFF · 16-bit, PSD · layered · (video: **Codec** and **Container**) |
| **Quality** | 1–100 (all formats except PNG, TIFF and PSD) |
| **Effort** | 1–9 (JPEG XL only) |
| **Layers** | TIFF only — **Keep Pixels layers** (see below) |
| **HDR** | HEIC only — **Keep HDR highlights** (see below) |
| **Colour** | **sRGB** (the default), **Display P3**, **Adobe RGB (1998)** or **ProPhoto RGB**. The wider three keep colours sRGB cannot show, except where the Color Mixer, Color Grading or a LUT shaped them; for the web and most screens, keep sRGB. An HDR HEIC is always written in sRGB. |
| **Resize** | Full size, or fit the **long edge / short edge / width / height** to a pixel count. The render is always done full-size and *then* resampled, so radius-based looks (Clarity, dehaze, sharpening) come out identical. |
| **Enlarge** | What happens when the target is bigger than the photo: don't enlarge, resample, or **AI upscale** (Pro). |
| **Sharpen** | Output sharpening — **None / Low / Standard / High**, applied *after* the resize. |
| **Frame** | Off, or a border added **around** every copy — any thickness, in white, black or grey, with a colour sampled from the photo and 1:1 / 4:5 / 9:16 shapes in Pro. |
| **Watermark** | Off, or a line of **text** or a **PNG** on every copy — font, size, colour, opacity, one of nine positions and a margin. |
| **Resolution** | The ppi written into the file's metadata (it doesn't change the pixels). |
| **Naming** | Original filename, a custom name, a custom name with a **sequence** (separator, start number, extension case), or a **Template** built from each photo's details — the same tokens as Rename ([chapter 2](/manual/browsing-and-culling/)), such as `{date}_{camera}_{n}` — plus **Include all versions** (see below). A **RESULT** block previews the names before you commit. Originals are never renamed. |
| **Metadata** | **All metadata**, **All except camera and lens**, **Copyright and creator only**, or **None**. With the first two, **Write GPS coordinates** and **Remove person info & faces** are separate switches — the two things you might not want to publish. A photo with a generative removal or filled edges carries the “edited with generative AI” label either way. |
| **If the file exists** | Add a number so nothing is overwritten (default), overwrite, or skip. |
| **Output** | Default is an **Exports/** subfolder inside each photo's folder; **Choose…** to override, **Default** to revert. **Subfolder** adds a folder inside it, which can use the same tokens — `{year}/{month}` sorts the copies by when they were taken. |

An export runs in the background in the **Jobs** panel (the toolbar button with the count). When it finishes, a message at the bottom of the window says so, with **Show in Finder**. If some files failed, the message offers **Retry**, and **Retry failed** in the Jobs panel exports just those again. An export interrupted by quitting Chili RAW carries on the next time it opens.

## Export favourites — ⌘E and ⇧⌘E

Two of your presets can sit on a key. In the export dialog's preset menu, pick a preset and choose **Set as Favourite 1** or **Set as Favourite 2**; from then on **⌘E** or **⇧⌘E** exports the current selection with that recipe immediately — no dialog, straight to the queue. The Export button's preset list shows which key each favourite is on.

Both keys are rebindable in **Settings → Shortcuts → Export favourites**, and the key belongs to the *slot*, not the preset: point Favourite 1 at a different preset whenever you like and the key follows. Delete the preset a slot points at and the slot is simply empty — the key says so rather than running something you didn't mean.

## Exporting every version

A photo can carry several **versions** ([chapter 5](/manual/develop/)). Normally an export writes the one that is live — the version you would see if you opened the photo — and nothing else.

Tick **Include all versions**, in the dialog's **File naming** section, and each version gets its own file instead. The name tells you which is which:

```
red_car_001_Warm.jpg
red_car_002_Cool.jpg
red_car_003_Punchy.jpg
```

The number is the version's place in the list and the name is the one you gave it, so two versions that happen to share a name still land as separate files. Photos with no versions are untouched — they write a single file, named as they always were — and the **RESULT** block shows you the whole expansion before you commit.

Each file is rendered with its own version's settings *and* its own Film Labor Look, so a version you filmed and a version you didn't come out as the two different photographs they are. Pixels overlays, frames and watermarks belong to the photo rather than to a version, so every copy carries the same ones.

When nothing in the selection has versions the note under the box says so, but the box itself stays live — it is part of the export recipe, and a preset on ⌘E runs it without showing you a dialog.

## Resizing, enlarging and output sharpening

Your Sharpening slider works on the full-size render, and a downsize throws most of it away — that's what **Sharpen** compensates for, on the pixels that actually get written. Start at **Standard** for web-sized JPEGs.

**Enlarge** is a plain three-way choice rather than a hidden checkbox, because one of the three invents detail. **AI upscale** (Pro, and only with a model installed) picks its engine for you by how far you're enlarging and how big the source is: one engine stays faithful on large photos, another invents convincing detail on small ones and on crops, and macOS's own 4× scaler handles very small sources. A **Strength** slider blends the model's result against a plain resample, and a **Compare** pane in the dialog shows you a crop of the result before you commit a batch. A note tells you how many of the selected photos will actually be enlarged.

To judge sharpening or an upscale on the *whole* photo rather than a crop, leave the dialog and press **⌥P** for Proof.

## Framing

Switch **Frame** on in the export dialog to put a border around every copy the export writes. It is off unless you turn it on, and it is one setting for the whole batch.

The canvas **grows** to make room: nothing is drawn over the photograph, and nothing is cropped off it. That is what separates this from the frames in Pixels, which paint over the edges of the picture at its own size — the two are different things and they can be used together.

- **Thickness** is a percentage of the photo's *short* side, not a pixel count, which keeps the border looking the same on a 2048 px web JPEG and on a full-size master.
- **Colour** is white, black or grey. A colour sampled from the photo itself, or one you pick by hand, lives in **Pixels** — see *Mounts* below.
- **Shape** (Pro) pads the photo onto a **1:1**, **4:5** or **9:16** canvas — the Instagram and Stories sizes — or a ratio you type. The photo is centred and padded, never cropped, so the border is deeper on two sides when the shapes disagree and the thickness you set is the minimum on the other two.
- **Orientation** decides which way up a shape stands. Left off, 4:5 and 9:16 are the portrait post and the Story whatever the photo is, so a landscape frame gets deep bars above and below. Turn it on and the shape follows the photo — 9:16 becomes 16:9 for a landscape frame, and the border stays even. A square is a square either way.

The **Preview** shows the whole framed canvas fitted in a fixed box, so a 3:2 and a 9:16 can be judged against the same frame of reference. What you are reading there is the proportion of border to picture, which is the thing "5 %" can't be pictured from.

A photo that carries its own **Mount** from Pixels keeps that instead of this frame, and the dialog says how many in the selection do.

If you also resize, the pixel count you type applies to the **photo**, and the border goes on after it — so a long edge of 2048 gives a 2048 px photograph with the border around it. A watermark is drawn **after** the frame, on the framed canvas, so it can sit on the border itself. Clips are always written unframed.

## Watermarking

Switch **Watermark** on in the export dialog to put a mark on every copy the export writes. It is off unless you turn it on, and it is the same setting for the whole batch, so one change marks all 200 files.

- **Text** — anything you type, in any installed font, in a colour and opacity you choose. `{year}` becomes the year the photo was taken, so `© {year} Your Name` dates each frame correctly.
- **Image** — a PNG, transparency and all. A logo with an alpha channel keeps its shape; anything else arrives as a rectangle. The file is copied into the app when you choose it, so moving or deleting the original later doesn't break the recipe.

**Size** and **Margin** are percentages of the *short* edge, not pixel counts, which is what keeps a mark looking the same on a 2048 px web JPEG and on a full-size master — and on a portrait frame as readily as a landscape one. With a **Frame** on, they are percentages of the framed canvas, since that is what gets written. For text, the size is the height of a capital letter. Nine positions place it in a corner, an edge or the middle; a centred mark ignores the margin.

The **Preview** shows the whole frame with the mark on it, so you can judge the placement before committing a batch. The mark is drawn last of all — after the resize and after output sharpening — so it comes out crisp at output size rather than resampled with the photo.

Saving all this into a preset carries the watermark with it; a preset that has one says so in the preset menu. Clips are always written unmarked.

## Exporting HDR

Choose **HEIC** and tick **Keep HDR highlights** under Format, and a photo whose highlights go brighter than white in the [HDR view](#hdr-photos) keeps them in the file. On a display that can show HDR, Photos, Preview and an iPhone show those highlights bright; anything that can't show HDR shows the standard picture — exactly what an ordinary HEIC export of the same photo would.

- The highlights follow your crop and the export's resize.
- A frame keeps its ordinary brightness, and so do a watermark and Pixels layers where they cover the photo; a see-through watermark lets that much of a bright sky show through. A cut-out keeps the highlights of what it shows, and a layer in a blend mode — a gradient wash, say — works on the photo like an edit, so the highlights under it stay bright.
- Photos with nothing brighter than white, RAW files on the AgX look, photos with a Film Labor Look and double exposures are written as ordinary HEIC. The setting is safe to leave on for a mixed batch; when it finishes, the message says how many files kept their HDR.
- Proof always shows the standard picture.

## Exporting with layers

If a photo has **Pixels** layers on it, two formats can carry them to Photoshop or Affinity as a real, editable layer stack instead of flattening them in:

- **TIFF** with **Keep Pixels layers** ticked. The file stays an ordinary 16-bit TIFF with an embedded colour profile — anything that can't read layers just sees the finished photo — and the layer stack rides along beside it.
- **PSD · layered**, which is layered by nature.

Either way the photo itself goes in as the **bottom layer**, with each Pixels layer above it keeping its name, blend mode, opacity, visibility and clipping. A watermark arrives as its own layer on top, so you can move or remove it in Photoshop. **Layered files are roughly twice the size**, because the photo is stored twice: once as the flattened image every app can open, once as the bottom layer. Photos with no Pixels layers are written exactly as before.

PSD tops out at 30,000 pixels per side; past that, export TIFF.

Export is **non-blocking**: a processing panel slides in from the right showing each image's status (Queued, Processing, finished size, or an error), and the rest of the app stays interactive. Closing the panel doesn't cancel the run — a floating **Exports** chip reopens it. Metadata is copied from the original for every format except JPEG XL.

## Tips

- Leave the tools collapsed to use Develop as a fast, full-screen browser; the heavy render only kicks in when you open the tools or the photo already has edits.
- Dial **Strength** down on a LUT for a subtler, blended look rather than the full effect.
- Reach for a **Quick Brush** (Dodge/Burn) before building a mask by hand — it's one click to a paintable adjustment.
- Because everything is non-destructive, **Reset All** always returns you to the untouched original.
