# SPM1 anatomy

An interactive 3D anatomy of the MinimaK SPM1 simple magnetised torus by Rideo Systems, drawn in the style of [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy): solid shaded parts with inked outlines. Its aim is the structure of the machine: what each part is, how it attaches to the next one, and where each number comes from. It does not model the plasma physics.

Open [`index.html`](index.html) in a browser. The first time it needs an internet connection, to load three.js from jsDelivr. There is no build step.

[`docs/user-guide.pdf`](docs/user-guide.pdf) shows how to use the page with screenshots, for anyone who opens it for the first time. The page offers it too: **Documentation** on the top bar opens it, and **User guide (PDF)** at the top of the **Controls guide** downloads it.

The page is a study reference: it opens on the parts and their sources, not on a show. Its **Install** tab adds a reference sheet for each vacuum joint, with the kit it takes, to print or save as a spreadsheet (see *Install*). Earlier versions also had a tour, a placement quiz, a guided analysis and a simulated control desk; those were removed so the page does one job well. The Hologram theme, removed with them, is back, redrawn (see *Hologram*). Links to the old desk (`#desk=1`) now open **How a run works**.

## The page

| Area | What it does |
| --- | --- |
| **Top bar** | Switch between **Study** and **Install**, or download the PDF under **Documentation**. Use **Find a part** (/) to jump to the parts list. The right side has voice and hand control, theme, settings, help, panel controls and **Copy link**. At narrow widths some tools use icons only. |
| **Viewer** | The model starts in a stationary three-quarter view. Drag to turn it, right-drag or Shift-drag to pan and scroll to zoom towards the pointer. The axis indicator at the top right lets you look from each side. The three landmarks show the numbers for Toroidal field coils (07), Vessel quarters (01) and Viewports (05). At narrow widths, select a number to see its name. Select it again to open the record. |
| **Assembly tools** | **Explode** separates the components and reveals **Spread**. **Assemble** puts them back together. **Cutaway** opens the vessel. **Vacuum vessel** hides or restores all of it (`H` with no part selected). Nothing is named on the model at rest; a selected part is named beside it, on a leader line. |
| **Camera controls** | At the bottom of the view, **Home** resets the camera and **Views** opens the list of angles. **Orbit** and **Pan** choose what a drag does. Use the zoom buttons or pinch on touch screens. The **Axis** lock (R) turns around the machine even after panning. Use the play button to rotate automatically. Interacting with the model pauses rotation. During inspection the camera tools move to the top. |
| **Status strip** | The strip shows the current gestures, scale and piece counts or the selected name. Hover over the strip for angles and zoom. Blueprint keeps the scale in the drawing and shows angles and zoom in the strip when the title block is folded. |
| **Panel** | **Components** lists 29 parts with pictures and piece counts. Choose one of seven groups or search across all groups. The arrow on each row inspects that component. Selecting the row shows the **Part record** tab with specifications, connections and sources. **About the machine** opens the introduction, **Viewport example** jumps to a worked example, and **Run guide** shows the parts used at each step. The panel also includes key figures, the controls guide and sources. |

The search box filters by name, spec, description and the sub-parts' sheets, so a size or a seal finds its hardware: "M8" lists every M8 bolt and nut ring, "o-ring" the three KF joints' centring rings. A word matches from the start of a word ("led" no longer finds "sealed"), a plural finds its singular, and words such as *the*, *between* or *where* are dropped, so a question in plain words works: "the gasket between the right and back quarters" lists the Right–back joint's gasket. Not every word has to match: the parts and rows that match best are listed, a word in a name counting for more than one in a sheet and a rare word for more than a common one, and a line under the box names the words nothing listed has, or says that nothing matched. Words that name a piece or a sub-part ("left viewport bolt", "gasket back") also list the matching pieces under their part, such as *Left viewport (webcam) · 16 bolts*; a click on one inspects that piece and keeps its sheet open. "Listed, not drawn" collects options and upgrades that are named in the sources but not drawn. The dot on a card gives the geometry basis (below). From the keyboard the list is one Tab stop, and the first Tab stop on the page, *Skip to the assembly*, jumps to it: ↓ from the search box enters it, ↑ ↓ move between rows, → ← open and close a group, Enter selects (Enter again opens the record), Space hides or shows, and `I` inspects the selected part.

**Open and close.** The top bar folds with its arrow and the panel folds with its chevron or the panel button. Their controls reappear beside the camera controls. F toggles both. Drag the divider to adjust the panel width, or focus it and use the arrow keys. Double-click to restore the default width of about 28% (350–430 px). At 960 px or less the panel moves below the viewer.

Selecting a part highlights it in the model and list. During inspection the upper toolbar holds the part name, piece stepper, camera tools and the actions available for that part. **Done** returns to the assembly with that part selected.

### Explode

**Explode** (E) separates every component in one step.

- The quarters move out, and the coils, ports and fittings lift off them.
- The PF and satellite coils rise.
- The table, the supplies and the pump drop away.
- Cables and the pump hose stay plugged into both ends.

The **Spread** slider next to the button, or `[` and `]`, sets how far apart they go (0.4× to 2.5×). `[` and `]` spread only what is apart: a part taken apart while inspecting, else the machine exploded; with nothing apart they say so rather than explode a machine that is hidden behind the part. The plasma is off while the machine is apart. The windows are clear glass, and each elbow has a real opening behind its port, so you can look into the vessel through any window.

### Inspecting one component

Double-click a part, choose the arrow in its row, press **Inspect** in its record or beside its name, or select it and press `I`. The rest of the machine fades to an x-ray ghost, then the part lifts out while the camera glides round to frame it, so you can see where it comes from. Its tools take the tool bar over the view; below, ‘the part’s tools’ means that bar. It is framed in the room the tools, step caption and sheets leave, never under them, with where it rests kept in the frame, taken apart or not, and as close as that allows. A part made of different objects (the gauge on its cable) is framed on its main object.

**Where the panels stack** (960 px or less), the inspect bar stays over the view. On a phone, or whenever the sheets use the bottom sheet there, it is one row across the top of the view: the part's name, one way to step (the steps once it is apart, else the pieces), **⋯** and **Done**. **⋯** opens the rest under the bar, as the same switches: **Take apart** with its **Spread**, **Open this joint**, **Turn to see**, **Ghost**, **Sheets**, **Copy link**, the pieces when the steps have the row, and **← name**. A pick closes it, and so do a tap outside it and Esc. While **Turn to see** is offered, **⋯** carries a dot. In Show me the breadcrumb takes the row, scrolled to its end, the sub-part. A step's caption sits under the row. The sheets are a bottom sheet that peeks (see *Sheets*), and the part is framed between the bar and the sheet. The view tools sit above the peeking drawer and fold away when it is pulled up.

- **What it fits onto.** The parts it is joined to (*How it attaches*), where they meet it, are drawn half solid with their bolts and nuts, rather than as ghosts: the gauge shows the stack with its KF16 adaptor; a gasket shows its two flanges and their 20 bolts and nuts. Parts joined to it from further off (the gauge's cable to the control drawer) stay ghosts. **Ghost** off hides them with the rest.
- **Which side.** The table's edges are named for the quarters above them, printed on the table top: Front, Right, Back and Left. While another part is inspected the table is only a ghost, and its names are hidden. The 3D view's text description says which side it is seen from. If the panel is folded, inspecting opens it at the part's record, and **Done** folds it again. Then:

- **Take apart** separates the part into its sub-parts along the directions they come off:
  - Bolts slide out of their holes and nuts come off the back.
  - Gaskets come out from between their flanges.
  - A KF joint opens: the clamp comes off, and the centring ring with its O-ring drops out from between the two flanges.
  - A TF coil's copper former, winding and cover band separate along the coil axis.
  - The pump's motor and fan cover come off its block.

  Its own **Spread** slider sets the spacing. A part with several pieces is taken apart one piece at a time, starting with the nearest. A weld does not come apart, so a port tube stays with its flange and weld; where nothing comes off (a welded port, a gasket on its own) **Take apart** is off and says why.

  When the sub-parts come apart toward you (their main direction within 20° of your line of sight), they hide one another, so **Turn to see** appears among the part’s tools: it turns the view until they lie across it, 15° short of square so it keeps some depth. The view never turns by itself, and under reduced motion it cuts.

  **Steps.** Taken apart, a piece shows every sub-part off at once (**All**). The arrows beside it, ‹ **Step n / N** ›, step through the order they come off: at step n the first n steps' sub-parts are off and the rest are still in place, and fitting runs back up the steps. The order is in `ORDER` in `parts.js` (nuts, then bolts, then the flange, a CF gasket last; a weld is never a step), tagged *assumed*, as no procedure is published. The viewport, for example, comes apart in four: its 16 nuts, its 16 bolts, the viewport flange with its window, then the copper gasket.
  - Over the view, each step says how, from its sheet: the size, length and spanner (*Draw out the 16 bolts, M8 × 50 mm (13 mm spanner)*), which way a flange's knife edge faces, and for a gasket that a new one goes in: a copper CF gasket is never reused. The step is announced.
  - The step's sub-parts are outlined, and so is the part they bear on (the port, for each of the viewport's steps). When it takes off a ring of bolts or nuts, each head is numbered with its turn in the star order (the legacy cross pattern of ASME PCC-1: 1, 11, 6, 16 … round a 20-bolt flange); a number whose head is hidden is drawn faint. Callouts hide while you step.
  - Resting the pointer on one bolt or nut of a ring names it, in the tooltip and the readout: *Bolt 7 of 20 · star 3*, its place round the ring (clockwise from the top, seen from the heads) and its turn in the star order. A click still keeps the ring's sheet.

  **Open this joint** (or `J`), on a gasket or a vessel joint flange, opens the whole joint, which is three pieces of two parts and so cannot be taken apart as one: the 20 nuts off in star order, the 20 bolts out, the two quarters eased apart along the joint (with their elbows, as the flanges are welded on), then the gasket out, last. The joint's pieces are drawn solid and framed at each step, and Turn to see is offered within 35° of its axis, turning to a three-quarter view. **Open this joint** again, or Esc, puts it back. Like **Take apart**, **Ghost** and **Sheets**, it is a switch: it keeps its label, and its switch says whether it is on.
- **Show me** brings one sub-part close up: the frame button on a sheet's bar or at the end of a **Made of** row, `Z`, Enter on a **Made of** row, or a double-click on the sub-part with a mouse. A tap on a sheet's bar is not one, as on a glove it sits next to × and Keep.
  - It frames the sub-part, on the piece in view, at two thirds of the free view, clear of the tools, step caption and sheets. It never turns the view. Under reduced motion it cuts rather than glides.
  - The rest of the part fades to a see-through wash with no outline, so the sub-part shows even through what is in front of it.
  - The breadcrumb among the part’s tools says where it is, each step a link: *Back quarter › Vacuum gauge › Sensor tube nut*. The quarter is the one of the vessel it is mounted on; the part link shows the whole part, the piece link that piece.
  - On a ring of bolts, one sample bolt (seen nearly side-on, on the outside of the ring) has its sizes drawn on as on a drawing: its length under the head with its thread (*M8 × 50 mm*), the grip it spans, and the width across flats of its head.
  - During a take-apart step, the caption names the sub-part in close-up. **Resume step**, **Esc** or the active **Show me** button restores the step’s instructions, highlight and camera.
  - Turning or zooming keeps Show me. Esc glides back to the view you had before it. Picking another piece or part, or Take apart, ends it there.
- **Callouts.** A piece taken apart names its sub-parts on the model, in the gutters beside it, with short stubs: *3 · 8 bolts*, numbered as the **Made of** rows, which carry the same numbers. At most ten show, five at text size 2, the largest and the kept ones first. They are laid out when the view stops and hidden while it moves, so they never slide about while you read them. Where they would not fit beside the part, or a stub would cross another or the leader line (below), they become numbered balloons on the part instead. A click or tap on one previews its sheet, and focus on a **Made of** row lights its callout. Screen readers skip them: the rows say the same.
- Pieces are named by where they sit. The gaskets are named by their joint (*Right–back joint*: joint k sits on the diagonal between two quarters). The eight joint flanges are named by their joint and the quarter they are welded to (*Right–back joint, right side*).
- A part with several pieces (three viewports, eight TF coils) starts with all of them, and a click or a tap on one picks it. The arrows beside **All** among the part’s tools, or `,` and `.`, step through them one at a time, and so does a click on a row of the **Pieces** table. The other pieces fade to ghosts and the camera glides to the one you picked. Where dimensions differ, the Part tab names the piece and its source. For example, the S10 clear-view references are 65 mm at the front and 90 mm at the left and back. Clicking **All** picks the nearest piece, or goes back to every piece.
- The **Pieces** table, in the part’s record, has one row per piece of a repeated part, named by where it sits, with whatever the sources tell apart for each piece and its tag: which ports each quarter carries, which port carries the pump line, the laser window or each electrode, and how each satellite coil is held. The piece in view is marked. Where the sources tell the pieces no differently (the TF coils, the joints, the PF pairs), a line under the rows says so. A part made of different objects (the HV supply and its two leads, the gas valve, the gauge, the spectrometer) has no Pieces table: **Made of** lists each object's sub-parts under its name instead.
- **How it attaches** names each part this one connects to, with a sentence on how the two are joined and its tags: the TF coils, for example, are wound onto copper formers mounted on the elbows (S4). Each of the 42 connected pairs has one sentence, read from either side, and a sentence that is partly a guess says which part is not published. While inspecting, a click on a name inspects that part, on its piece nearest the one you were looking at (from the webcam, *Viewports* opens on the left viewport); from a view of every piece it opens on every piece too. Every link goes both ways. **← name** among the part’s tools, or `Backspace`, goes back to the part and piece you came from.
- **Ghost** (or `G`) turns the see-through ghost of the rest of the machine on or off.
- **Copy link**, under **Share** in the part’s tools (under **⋯** on a phone), copies a link to what you are looking at (below).
- **Esc** steps back one level: the preview, then Show me, then the joint opened, then the step shown (back to **All**), then from one piece to the whole part, then to the assembly, then the selection. It never closes a kept sheet. During a step close-up, Esc resumes the step first. Otherwise, on a phone it first closes **⋯**, then lets a sheet that is pulled up down again.
- **Done** is at the end of the part’s tools, under **Leave**. It returns to the assembly with the part still selected. You can follow the part back to its place:
  1. A part that was taken apart goes back together.
  2. The part flies home while the camera glides back to the view you had before.
  3. The rest of the machine gets its outlines, then turns solid, and the plasma lights again.

  Any drag, zoom or view button during the move takes over the camera. With reduced motion turned on, it goes back at once.

### How a run works

The overview under the cards has a live plan view of the assembled machine from above: the table, vessel, plasma, coils, ports, viewports, pump and hose. The plan lights the part under the pointer in the view or the components list, and marks selection and hidden parts. Pointing at the plan or its labelled key lights the model too; a click selects and a double-click inspects.

**Run guide** in the side panel (or `#run=1`) opens **How a run works**. Each of the four steps cites sources and shows pictures of the parts it uses. Click a picture to select a part or, during inspection, to inspect it.

1. **Pump down**: the rotary vane pump empties the chamber through the pump port and the bellows line, and the gauge reads the pressure.
2. **Let in a little gas**: nitrogen or helium, through a valve on the stack.
3. **Strike the glow**: the 4 kV pulsed supply puts high voltage between the electrodes (the anode) and the chamber wall (the cathode).
4. **Add the magnetic field**: the TF coils brighten the glow and gather it into a ring; PF1 and PF2 move it up or down.

The order follows the webinar (S4 slides 16–27). No operating procedure is published, so the steps say what each part does in a run, not how to operate the machine. Old links to the control desk (`#desk=1`, `#run`) open this section.

### The viewport example

**Viewport example** (on the tool bar, the link under the machine’s name, or `#example=viewport`) is a short worked example of reading the page. The left viewport bolts directly to its lateral port. **Locate the 16 bolts** inspects the left viewport with its bolt sheet open: the hole row gives Ø8.4 mm with its **S9** tag, the thread is marked *Standard reference* and the length *Derived*. **Read the flange dimensions** opens the flange's sheet. A source tag opens the Sources tab at that reference; its back link returns to the same row, piece and sheet. Browser Back returns to the overview. It uses the ordinary controls: nothing is locked or replayed.

### Voice control

**Voice** on the top bar (or `V`) listens for one command or question at a time, using the browser's own speech recognition: no account, no API key and no model in charge of the scene. The bar over the view shows what was heard before it acts. Commands run through the same functions as the buttons and keys: “go to the TF coils”, “inspect the vacuum pump”, “detach the left viewport”, “take apart the viewports”, “explode the machine”, “turn left”, “hide the optical table”, “reset”. Part names match generously, including spoken aliases (“ring magnets”, “pirani gauge”, “e stop”) and pieces named by where they sit (“left viewport”, “front quarter”). “Inspect it” and “what does this do?” mean the part already selected; “don’t explode it” does nothing.

Questions are answered only from material already on the page: each part's purpose, practical notes, specification rows, piece rows and connections in `parts.js`. “What does the Langmuir probe do?”, “how many TF coils are there?” and “what is the major radius?” select the part they are about, show the passage with its source tags, and read it aloud unless **Speak** is turned off in the voice bar. If the page does not cover something, it says so rather than inventing a specification. Typing in the voice bar does the same thing, for browsers without speech recognition and for quiet rooms; where recognition exists, the browser may send the audio to its own speech service, as it does for any site using the Web Speech API.

The command parser and answer retrieval are in [`voice.js`](voice.js), kept free of DOM and three.js code so they can be checked on their own; `index.html` performs each action.

**Optional AI assistant (`AI` button in the voice bar):** Users can keep **Built-in (Offline, no key)** or connect their own LLM directly from the browser via [`llm.js`](llm.js) — choosing between **Google Gemini**, **OpenAI GPT**, **Anthropic Claude**, **OpenRouter**, or a **local/custom OpenAI-compatible endpoint** (such as Ollama or LM Studio) — with live model fetching, custom **AI guidance** presets and freeform instructions, **Smart hybrid** or **Always AI (Siri conversation)** routing, **multi-step commands** (subsystem isolation, sub-part close-ups, joint inspection, multi-step visual changes), and **guided 3D tours**. API keys stay in `sessionStorage` unless the user opts into **Remember key**, and every technical claim and action returned by an LLM is grounded against the page's material and validated before running.

### Hand control

On a laptop or larger display, press **X** or choose **Hand**. Choose your screen profile and start the camera. The webcam needs HTTPS or localhost. The page loads MediaPipe’s Hand Landmarker on first use and processes video on your device. The preview stays visible while the camera is running. **Exit hand mode** stops the camera.

- **Point** to see a part’s name. Hold the ring still on the same part for half a second to select it, then **pinch** to inspect. Point at an edge button and pinch to use it. During inspection use Previous piece, Next piece and Done.
- **Curve your fingers around an imaginary apple** to turn the machine. **Close your fist** to pan. Hold either pose for 0.2 seconds before moving. The front follows your hand.
- **Open your palm** to release immediately. A brief tracking glitch pauses a turn or pan for up to 180 ms. If your grip returns nearby, movement resumes from that position.
- **Make two apple grips** and spread them to zoom in or bring them together to zoom out. Close both hands into fists and move them together to pan at the new scale. Open either palm to stop.
- **Hold a V sign** with your index and middle fingers to switch voice control on or off.

**Calibrate** is optional. Point at each corner ring and pinch. Then present one hand and hold each pose still until the prompt advances, in order from open palm to apple grip to fist. Your browser saves the profile, reach limits and three finger-bend values. **Cancel** or **Esc** keeps your previous settings. See [hand.js](hand.js) for the gesture rules.

### Install

**Install** on the top bar opens a reference sheet for each of the 21 vacuum joints: the four vessel joints, the lateral ports, the top and bottom ports, the gauge and gas stack, and the KF joints of the pumping line. The view and the panel step aside for it; **Study** brings them back. Every sheet is **Reference only**: it identifies a joint and checks a kit, and is not an approved procedure.

- **The list** (left) names each joint with a stable ID, such as `vessel-rb` for the right–back vessel joint, under five headings. Click a joint for its sheet; its checkbox adds it to the kit. **Select all** and **Clear** set every box.
- **A joint's sheet** gives its two ends, where it is and its kind (ConFlat bolted or KF clamped); its kit, one line per item with the drawn quantity and a separate **Confirmed stock**; the sizes behind each item from the parts' sheets, each with its evidence spelled out (*Published · S9*, *Standard reference · S9*, *Photo estimate*, *Photo measurement*, *Derived* or *Assumed*); what a bench needs and no source gives (as-fitted hardware, tightening, seal and cleanliness, leak acceptance), marked **Awaiting owner data**; and its sources in full. **Show in the 3D view** leaves Install and inspects the joint.
- **Kit for the selected** adds up the ticked joints. A joint counts its kit once at its own quantity, however many pieces draw it: the right–back joint is drawn as two flanges and a gasket, and takes 1 gasket, 20 bolts and 20 nuts. Fitted hardware, single-use consumables, options (the Langmuir probe's port) and spares are listed apart; confirmed stock and spares are *Awaiting owner data*.
- **Print or save PDF** prints the kit and then a sheet per selected joint, each from a new page, black on white in any theme, each with the status, revision and date. A joint's sheet fits one A4 or Letter page; all 21 joints and the kit come to 23 A4 pages.
- **Download CSV** saves the selected joints as a UTF-8 spreadsheet file: a line per joint and kit item (quantity, unit, sizes and their evidence), a line per missing field, then the kit totals and spares. Every line keeps *Reference only* and *Awaiting owner data*.

The joints are in [`joints.js`](joints.js). In Install only `/` (find a part, which goes back to Study) of the view's keys acts. A link to Install opens without drawing the model, which draws once you leave.

### Checks

Seven suites drive the page in headless Chrome. Run each from the repository root, one at a time, so renderer contention cannot affect the results:

```bash
node review-panel/shot.mjs . review-panel/strip-check/checks.json review-panel/strip-check/out
node review-panel/shot.mjs . review-panel/desk-check/checks.json review-panel/desk-check/out
node review-panel/shot.mjs . review-panel/guide-check/checks.json review-panel/guide-check/out
node review-panel/shot.mjs . review-panel/install-check/checks.json review-panel/install-check/out
node review-panel/shot.mjs . review-panel/voice-check/checks.json review-panel/voice-check/out
node review-panel/shot.mjs . review-panel/hand-check/checks.json review-panel/hand-check/out
node review-panel/shot.mjs . review-panel/lawson-check/checks.json review-panel/lawson-check/out
```

- [`review-panel/strip-check/`](review-panel/strip-check/README.md): the top bar, tool bar, panel, search, selection, inspection, sheets, keyboard and touch, and layout in every theme; 5,366 checks.
- [`review-panel/desk-check/`](review-panel/desk-check/README.md): **How a run works** and old desk links; 28 checks.
- [`review-panel/guide-check/`](review-panel/guide-check/README.md): the viewport example on desktop, with reduced motion and on a phone; 61 checks.
- [`review-panel/install-check/`](review-panel/install-check/README.md): the joint data against the model, the kit's arithmetic, Install on screen, keyboard, three layouts, print and the A4 and Letter PDFs; 111 checks.
- [`review-panel/voice-check/`](review-panel/voice-check/README.md): voice transcripts driven through the page — go to, inspect, take apart, grounded questions across parts, sub-part sheets, glossary, joins, run guide and upgrades, explode, reset, views, steps, joints, typed fallback, and mocked LLM assistant / guidance / multi-step / tour checks; 59 checks each on desktop and phone.
- [`review-panel/lawson-check/`](review-panel/lawson-check/README.md): the Lawson chart tab on desktop and phone, in every theme.
- [Hand checks](review-panel/hand-check/README.md) exercise selection, inspection, grip and fist movement, release, zoom with two apple grips, calibration, voice, preview alignment and tracking loss with synthetic landmarks.

### Words explained where they are used

About two dozen words a first-year student may not know are explained on the page: torus, toroidal and poloidal, TF and PF, solenoid, tokamak, ConFlat (CF) and DN, knife edge, KF, OFHC copper, eV, glow discharge, cathode and anode, Langmuir probe, Pirani gauge, mbar and Torr, UHV, bake-out, TIG welding and feedthrough. On each page (the components list and its overview, a part's record, a part card, a sheet) the first use of each word in the text has a dotted underline. A click, or Tab onto it, opens the definition under its paragraph or table row, and a second click closes it; hovering alone opens nothing. One use can explain two words: *DN160CF* opens both DN and ConFlat. A definition taken from one of the sources carries its tag.

### Sheets

While inspecting, each sub-part has a technical sheet, and the sheets sit in a column on the right of the view. **Sheets** among the part’s tools, or `S`, turns them off and on.

- **Room.** The column is 280 px wide, wider at a larger text size, and keeps its room even while it is empty. It stays clear of the step caption and, where the panels stack, the inspect bar. The camera frames the part in the rest of the view, so nothing that opens in the column moves the camera or covers the part. A column needs a view of at least 660 px (280 px more for each extra 1× of text size), which leaves the model at least 360 px. A narrower view has a bottom sheet instead (below).
- **The part card.** The part's record describes the component. When it is not beside the view, because the panel is folded or the window is 960 px wide or less (where the panel sits under the model), the column starts with a card that shows the same, built by the same code. It folds like a sheet and has no ×.
- **Previews.** Rest the pointer on a sub-part (it moves less than 4 px for 150 ms) and its sheet opens under the kept ones, with a dashed edge and the label *Preview*. A pointer crossing the model on its way somewhere opens nothing. The preview stays until the pointer rests on another sub-part, or you press **Keep** or × on it, press Esc, or change piece or part. On the way to it, pausing over empty space or over another sheet never closes it, and neither does a click that misses. It takes at most half the column, and a longer sheet scrolls inside it.
- **Keeping.** With one piece shown, or on a part with one piece, click the sub-part in the model, press **Keep** on the preview, or click its row under **Made of** in the record (or press Space on it; Enter on a row is Show me). The sheet opens at the end of the column and scrolls into view. A click on the model never closes a sheet: a click on a kept sub-part, on any piece, scrolls its sheet into view again, so a shaky hand or a double tap cannot lose it. × on the sheet's bar, or its row under **Made of**, closes it.
- **Small parts are easy to hit.** With a mouse, a click that hits nothing picks the smallest part within 12 px of it. On touch, a tap picks the smallest part within 24 px of the finger, even when it lands on a bigger one, so a tap on a flange beside a nut gets the nut. A press counts as a click unless it moves 10 px.
- **A loupe under the finger.** On touch, a finger held still for half a second opens a loupe above it: the view under it at 3×, drawn again by the renderer rather than stretched, with a ring at the point and the name of what a tap there would pick (*Bolt 16 of 16 · star 16* on a ring of bolts). Sliding the finger moves it. Lifting it acts as a tap there: inspecting, it previews that sub-part's sheet, or picks the piece with every piece shown; outside, it selects the part, or answers the question asked. Lifting over nothing changes nothing, so a preview stays open.
- **One sheet per sub-part.** Sheets belong to sub-parts, not pieces. The copper former kept on one TF coil is the same sheet on all eight, and the former is lit as kept on every coil. On a part with several pieces, the bar says on how many pieces the sheet is the same: *Same on all 8*, or *On 4 of 5*. What does tell the pieces apart is in the **Pieces** table.
- **The column scrolls.** Nothing in it folds or closes by itself. The chevron on a sheet's bar folds the sheet to its bar, which names the sub-part in full; the chevron again opens it. The header counts the kept sheets: **Fold all** folds them and the part card, and **Close all** closes the kept sheets.
- **Floating.** Drag a sheet, or the preview, out of the column by its bar: it floats where you drop it, and a preview dropped there is kept. Drop it back on the column to return it. While a sheet floats, **Tidy** (or `L`) in the header puts every floating sheet back. The camera never moves for any of this.
- **The bottom sheet.** In a view under 660 px (a phone, a narrow window, or a 1000 px window with the panel open) the sheets are a sheet across the foot of the view, one card at a time. It peeks: 30 % of the view's height, enough for the card's name and its first lines, and the camera frames the part above it; that room is kept even while it is empty. Pull it up by its head (a drag, a tap on the head, or ⌃) and it takes 72 % of the view to read, the card scrolling inside it; push it down, tap the head again, or press Esc, and it peeks again. The camera never moves for it, and inspecting another part lets it peek. Its head reads *‹ card › · Close all · ⌃*. The arrows step through the part card (when the inspector is under the model) and the kept sheets, and say which one shows: *Part · 2 kept*, or *Kept 2 of 3*; with one card and no preview there is nothing to step through and they are not shown, and **Close all** shows once a sheet is kept. A preview takes the card while it lasts, and the arrows clear it.
- **Mouse or touch.** The gestures follow the input, not the width. With a mouse, resting on a sub-part previews it and a click keeps it, in the column and in the bottom sheet alike. On touch, a tap previews, **Keep** keeps, and a tap on a kept sub-part shows its sheet. With every piece shown, a click or a tap picks a piece instead.
- **Linking.** Hovering a sheet lights its sub-part in the model, and pointing at a kept sub-part lights its sheet. A row under **Made of** or **Pieces**, a card of the components list or the search, and a part's name under **How it attaches** light their part too, on hover and on keyboard focus alike.
- **The leader line.** One line runs from a sheet to its sub-part, ending on a point of it you can see: the sheet under the pointer or keyboard focus, else the sheet kept last (in the bottom sheet, the card it shows). Like the callouts it is drawn only while the view is still, so nothing moves as you turn; when you stop, it is drawn again to where the sub-part now is.
- **What the light means.** The selection is teal in Colour, amber in Greyscale and the hologram, and red pencil in Blueprint (below). The layers, lines and glows below are drawn in that colour. A part stays solid and keeps its own materials; the colour lies over it like a thin layer of coloured glass, following its light and shade, with a slight sheen and glint.
  - **Under the pointer** (or named by a row or link): a light layer of the colour and a pale line of it just inside its edge, so you know which part you are on.
  - **Previewed:** the same, with the line dashed.
  - **Selected, or a kept sheet's sub-part:** a fuller layer, a deeper line and a soft glow outside its edge, and its lines in full ink. While one is selected or kept, the rest of the machine fades back toward the paper with lighter lines (halfway on the machine, a little while inspecting), so the selection reads first. The hologram is never dimmed.
  - **The sub-part whose sheet is under the pointer:** a little brighter still.

  The line and glow follow only the part's own outer edge, never a part standing in front of it. The interface marks the selection in the same colour: the leader line from a sheet, the sheet and callout under the pointer.
- **Coming back.** Each part keeps its sheets, folds and places, so going back to it by a link, or inspecting it again later, brings them back.

A sheet gives the material, the dimensions and notes, with a tag on every row. Which port carries the probe, and which viewport serves the webcam, the spectrometer or the eye, is not published, so those Pieces rows are tagged assumed. A source id (S1–S10) means the number is published there; a click opens the source. The other tags say how a number was arrived at, and one key at the foot of each sheet and of the Part tab explains the ones it uses:

- **photo**: scaled from the webinar photos.
- **measured**: measured on a top-down photo of an SPM1. Its camera was fitted to parts of known size: the DN160CF joint bolt rows on the 230 mm major radius, a DN100CF flange and the 25 mm breadboard grid. So a size is read at its own height, not at the midplane's scale. The TF coil band and placement, PF1/PF2, the central former, the satellite coils and the lateral port length come from it. [MEASUREMENTS.md](MEASUREMENTS.md) lists every measurement, how it was made, and its sources.
- **std**: follows from the CF standard (S9), but the SPM1's own part is not published. Bolt and nut threads are tagged this way. A click opens S9.
- **derived**: worked out from tagged numbers (vessel volume, field on axis, cable per coil, bolt grip).
- **assumed**: not published, picked for the drawing (KF40 reducer outlet, probe placement, TF winding layout).

The Part tab shows the part's basis as *Drawn from: published spec*, *photos* or *a guess*, with the same dot as the tree. That is how far to trust its drawn shape and position, not the numbers in its rows.

- **Vacuum hardware** is drawn to the standard and documented from it:
  - ConFlat flanges, port tubes and copper gaskets for DN40, DN63, DN100 and DN160 come from the MBE-Komponenten table: OD, thickness, bolt circle, holes, knife edge and seal recess.
  - Bolts and nuts get the thread their holes take (M6 or ¼-28; M8 or 5/16-24) and their grip length.
  - The viewport windows (Kodial glass, Kovar sleeve, 90 × 6 mm for DN100CF, 65 × 3.5 mm for DN63CF, 38 × 3 mm for DN40CF, 350 °C bake-out) come from Lesker's reference parts.
  - Each sheet says when the SPM1's own part is not published.
- **The optical table** is drawn to Thorlabs' drawings (S12, S13): a B9090B Nexus breadboard, 900 × 900 × 110 mm with 5 mm steel skins, a black side trim and 36 × 36 M6 holes on 25 mm, on a PFR9090-8 rigid frame 800 mm high, with 100 mm legs, rails along the back and sides at two heights, a cross bar at each height near the open front, and levelling pads and feet. So the top stands 910 mm off the floor. The photos identify it: THORLABS and NEXUS on the front trim, the black frame with its badge on a leg. The rails' depth and heights are scaled from the frame's drawing, which does not print them.
- **Coils, electrodes, the gauge and the control parts** carry what the sources and photos show. Where nothing is published, the sheet says so rather than guessing.

### The frame

The frame round the drawing stays quiet. The page's title, its one `h1`, is the machine's name in plain bold capitals with what this is under it in small grey capitals, beside the torus glyph at the top bar's left; under 1180 px, and where the page stacks, only the name shows. The top bar's tabs and the panel's section heads are in capitals, the tools' labels in sentence case. Archivo carries the names, the text and the hint, and Red Hat Mono the measurements, with tabular figures wherever numbers line up or change. The quarters' names in the view keep the capitals of the letters printed on the table. The top bar spans the page above the view and the panel; the tool bar and the hint float over the view.

### Themes

Use the cube menu in the top bar to switch appearance. The arrow keys cycle through the options and the page remembers your choice. The menu has four: **Colour**, **Greyscale**, **Blueprint** and **Hologram**. The default follows your system setting, with Colour for light and Hologram for dark. Old Night links open Blueprint, and old links and saved choices for the white Colour (`#theme=light`), Industrial studio (`#theme=studio`) and Observatory (`#theme=space`) open Colour.

Colour is the lab workspace (`#theme=lab`): the colour model, with copper accents and a gridded floor under a muted teal-to-violet backdrop, and a dark component panel that connects the numbered parts in each group. Greyscale and Blueprint build their panels the same way, in their own palettes. Colour, Greyscale and Blueprint each show a winding diagram and illustrated key figures.

In every theme a line is drawn about a pixel wide however close you are, so zoomed out the lines inside a part (its creases, bolt heads, the coils' wrap, panel seams) would crowd into dark bands. They fade as you zoom out, to 45% at the home view (70% in Greyscale, whose white parts lean on their lines, and 55% in Blueprint), while each part's outline stays full, as an illustrator draws a figure seen from further off. From about twice the home zoom inward every line is full, and a selected or kept part always keeps all its lines. Zoomed out past the home view, every line also gets thinner, gently, with the square root of the zoom against home: down to 64% of its width on a phone zoomed fully out, 78% in a 1280 × 800 window. The drawing then reads as a smaller copy of the home view rather than the same lines crowded onto a smaller machine. A selection's own outline keeps its width.

- **Colour**: the machine in colour, solid shaded parts with inked outlines, its bare metals (the stainless, the copper, the brass and bronze fittings) reflecting a small studio fixed to the view, set in the lab: a gridded floor with a graduated ring, field lines fanning out round the vessel and a teal-to-violet glow behind it.
- **Greyscale** uses a shaded white CAD drawing on warm drafting paper, a dot grid with a cross every fifth dot and a graduated ring on the floor. Amber highlights the main action, active tools, links and the selected component.
- **Blueprint**: white drafting lines on blue paper, with centre lines, dimensions and a foldable title block (below).
- **Hologram**: glowing blue on night, in an ice-blue HUD (below).

**The viewer.** The screen layout lives in [workspace.css](workspace.css), loaded after the base and theme styles in [index.html](index.html). The same controls work in all four themes. The assembly and camera groups share one toolbar during inspection, leaving room for technical sheets. The part thumbnails in `thumbs/<theme>/<part>.webp` also appear in the run guide. Generate them with `node review-panel/thumbs.mjs` after changing a drawing.

### Greyscale

White with grey and black shades, like a line rendering from a CAD package, on a white page.

- The light comes from the upper left and turns with the view. Each face takes one of five flat shades by how squarely it faces the light, so rounded parts show bands.
- Parts cast hard shadows on each other and on the table. They come from a 4096 × 4096 shadow map that covers only what the view shows, so they stay sharp when you zoom in. A shadow takes a lit face to the shade of a face just turned away.
- Every part is white: its greys and black come only from the light's shades, the cast shadows and the ink. What would vanish in white keeps a grey: holes and slots, the printed lines, the dark screens and LEDs.
- Two things are in colour. The plasma glows blue and lavender, as in the colour drawing. These colours are illustrative. The selection is amber, the one warm colour on the white and greys (see *What the light means*). The plasma turns amber too while it is selected, but keeps its blue-violet glow while you inspect it.
- The stage is a white studio, grey toward its foot, with a ring of ink ticks on the floor; the panels and sheets are smoked glass, graphite with white type, as Colour's are, while the turntable, which stands on the stage itself, are in ink. The readout is a grey LCD. The amber marks the selection there too, on an ink edge. Focus rings and the axis triad are ink.

### Blueprint

A contact print of an engineering drawing: white lines on Prussian-blue paper, set out as a sheet.

- The parts are the paper's own blue, a touch lighter for parts that are light in the drawing, and nearly flat: a face takes only a faint shade from the light, so the lines carry the drawing. The lines are white, with a slight bleed, and the paper is a little lighter in the middle, with a fine grain and mottle.
- **The sheet.** A frame runs inside the view's edge with zone marks, 1–6 across and A–D down. The axis triad, the tool bar and the scale bar sit inside it. The title block sits bottom right on wide windows and starts folded to its title and chevron. The chevron unfolds the scale (1:N, worked out from the zoom; dimensions in millimetres), the view, what is shown, and where the figure comes from; it folds them away again, and the page remembers the choice. While folded, the hint shows the readout. Inside the frame the paper has a faint grid, a line every 16 px and a firmer one every fifth. It is ruled on the paper only, so it never crosses the drawing, and it stays put while the machine turns and zooms, as grid paper does.
- **Centre lines.** Dash-dot lines, as a drafter draws them: the torus's axis through the central former and its centre circle, the plasma's path, and the axis of each round part, carried with it when the machine comes apart. Their pattern keeps its size on screen at every zoom.
- **Dimensions.** On the whole machine at rest, three true sizes in millimetres, from the model's own sizes, with extension lines and arrows: the table's height (910) and width (900), and the torus's centre circle (Ø460). They leave while you inspect a part, take it apart, explode it, hide the table or play Where does it go?, and on a phone, where there is no room. Each one moves as on a drawing: drag its line to set it further off or nearer, or drag its figure to slide it along the line as well. A double-click puts it back, and the page remembers where they are.
- **The selection** is a red pencil mark: a red wash with diagonal hatching, finer when selected or kept, and a red line and faint glow on its edge. The interface marks it in the same red.
- **The plasma** is stippled in white dots, denser at its core: a drawing does not glow.
- The stage is the print itself, with no light of its own. The panels are the print's blue glass with light text and square corners. A sheet is a drawing sheet: a double frame (the lit one's inner line in red pencil), squared paper, its head a title block of ruled cells, and its names, labels and figures in the mono's capitals. The scale bar sits over the sheet's lines, as text breaks a line on a drawing; the hint is in the status bar.
- In a narrow view (under about 760 px of view) the title block shows only its title while folded and its scale when unfolded. On wide windows it stays bottom right, even in a narrow pane. Where the panels stack it moves to the top left, clear of the scale bar, and steps aside for the inspect bar or a step caption.

### Hologram

The look follows a picture of a holographic projection the owner chose: steel-blue glass with pale, almost white edges on a dark navy-teal night, a violet ring of plasma inside, and a dark gunmetal projector base under it whose light fans up into the machine. Three designs were drawn against the picture, each criticised the other two against it, and this one merges what each did best.

- **Glass and edges.** Every surface is faint steel-blue glass (`#3880d2`, a touch toward cyan), a little brighter for parts that are light in the drawing and fuller at its rims, where it turns away from you, so a part reads as a volume of light and the inside of the machine shows through. The bare steel round the vessel (flanges, fasteners) and the aluminium are a paler silver (`#b0bde2`), as the picture's flanges are. The light lives on the edges: the lines are ice white (`#c8d6fa`), laid over the glass, not added to it, with a narrow glow.
- The nearest surface is drawn at full strength and the ones behind it at about a third, so the front still reads first. Depth cueing, as the vector displays did, adds to it: the front quarter of what is framed (the machine, or the part inspected) at full strength, fading to 60% at the back, so the back of a ring reads as the back.
- **A subject.** The torus is what the eye finds, as the picture's projection is. The vessel, its magnets and the discharge carry the light; the diagnostics and the pumping and gas mounted on it a step less (about 0.7); the stand under it (the optical table, legs and posts, the cabinets, the pump and its hose, the HV supply) recedes to quiet outlines (0.5; the supplies, the pump and its hose 0.46) over almost no glass. A part's edges are drawn at its rank and its glass at the rank squared. A part selected, kept, under the pointer or inspected is always at full strength.
- **Never glaring.** The frame is drawn to half floats where the graphics card can, so stacked glass is not cut off at white before it is toned. The tone curve first compresses the strongest channel of the light, the others in proportion so the hue holds, then rolls each channel off with a touch less blue, so a bright face tops out at a pale steel-blue silver and almost nothing clips. Light bleeds round what glows: the bright parts (the lines, the plasma, the emitter) are blurred at half size, narrow and wide, and added back. The drawings in the other themes stay crisp.
- **One other colour.** Only the plasma, which carries energy, glows in another colour: a slim blue-violet ring with a diffuse lavender core, seen through the walls. The displays and LEDs are a step paler blue. The selection is orange, the blue's opposite: a selected part, or a kept sheet's sub-part, brightens a little under an orange layer, with an orange line and a soft glow, and stays faintly visible through whatever is in front of it. A hovered part brightens a little under a lighter orange, and a preview the same with a dashed line. The rest of the machine is never dimmed.
- Wide bands of light, about 12 cm apart, drift slowly up the model, and a bright sweep passes through it every 7 s. There are no scan lines: a projected light has no raster.
- **The projector.** The machine stands on a low gunmetal base, 134 cm across and 10 cm high, its top flush with the floor the stand stands on. Its top is dark blue emitter glass with a lens half its width in the middle: a bright cyan lip, a white-cyan heart and faint rings drifting outward between them. A lighter bevel with broken LED arcs runs down to a ledge with four tabs, each with a small lit window, and an LED bar on the side between each pair. From the lens a beam rises 100 cm to under the vessel: fine rays in two shells, fanning out from the lens, brightest there and fading as they climb, a few falling short, each shimmering slowly, with a thin haze between them and dust drifting up through it. On the floor round the base a 10 cm grid fades out, crossed by three thin broken rings, the outer two turning slowly opposite ways, with a pulse running outward. The base is not part of the SPM1: it is the theme's stage. It, the beam and the dust step aside while a part is inspected.
- The stage is a dark navy (`#08121d` at the top to `#060f19`), with a faint grid over the page and the view.
- **The frame** uses dark surfaces and cyan for selected tools and part numbers. The machine retains the plasma glow and orange selection highlight.

The model’s animation runs at 30 frames a second while the page is idle, and stands still with reduced motion.

### Keys

Arrows turn, Shift+arrows pan, `+`/`−` zoom, `0` resets, `A` fits everything, `1`–`4` pick a view, `E` explode, `[` `]` spread, `C` cutaway, `I` inspect, `T` take apart, `J` open the joint, `,` `.` previous and next piece, `G` ghost, `S` sheets, `Z` Show me, `L` floating sheets back into the column, `Backspace` back to the previous part, `Esc` one step back, `F` panels, `V` voice control, `X` hand control, `H` hide, `O`/`P` left-drag turns or pans, `R` turn about the machine's axis or the middle of the view.

### Settings, links and access

- **Settings.** The Controls tab starts with two, and the page remembers both:
  - **Text size**, 1×, 1.5× or 2×, scales the sheets, the tool bar, the hint, the part’s bar, the view's labels and the tooltips, for a projector or a lecture hall. The tool bar grows at most 1.5× (1.25× in a window under 1180 px), so it never covers the model. The sheet column widens with it; at 2× in a 1920 × 1080 window a sheet's numbers are 25 px.
  - **Single-letter keys** can be turned off, for speech input or a hand that presses keys by accident. Then no key that types a character does anything; the arrows, Esc and Backspace still work.
- **Links.** The address follows what you look at: the part, the piece, the kept sheets, Take apart and its step, the joint opened, Show me, the view and the theme, as in `#part=gaskets&piece=right-back-joint&sheets=ofhc-copper-gasket`, or `show=vacuum-gauge.sensor-tube-nut` for Show me on the gauge's sensor nut, or `joint=1&step=2` for a joint opened at its second step. `#run=1` opens **How a run works** (old `#desk=1` links do too), and `#example=viewport` the viewport example. `#install=kit` opens Install on the kit and `#install=vessel-rb` on a joint's sheet; `pick=vessel-rb,stack-gauge` selects joints for the kit (`pick=none`: none; left out, all). Opening it, even in a fresh browser, inspects the same piece with the same sheets kept. A piece or a sheet can be named by the start of its name (`piece=right-back`), and an exact name wins. Inspecting another part or piece adds a step to the browser's history, so Back returns to the part before; turning the view only updates the address. **Copy link** in the top bar or inspection toolbar copies it; the part's **Copy link** is under **⋯** on a phone.
- **Screen readers.** A status line announces Take apart, Explode, Ghost, Sheets, hiding and showing, leaving Inspect, each question and its answer, and what a search found nothing for (the line under the box is a status). A source tag moves focus to its source in the Sources tab, with **← back** to return to where you were. The 3D view's focus ring is drawn inside its edge, and moving keyboard focus away from the play button stops automatic rotation.
- **Touch.** Under a coarse pointer every button is at least 44 px. While a finger is down or the camera glides, the view draws at one pixel per CSS pixel and the Greyscale shadows wait, so it keeps up on a tablet.

## Files

| File | What it is |
| --- | --- |
| [`index.html`](index.html) | The page: renderer and ink pass, turntable camera, inspect mode, components list, panel, and Install with its print stylesheet and CSV |
| [`device.js`](device.js) | The geometry in centimetres. One table of dimensions (`D`) at the top, the ConFlat sizes (`CF`), and `DETACH`, how far each part travels when inspected. Each piece carries `apart`, where it goes in the exploded view. Each mesh carries `sub`, the sub-part it belongs to, and `ex`, where that sub-part goes when the part is taken apart |
| [`parts.js`](parts.js) | The documentation: `SOURCES`, `GROUPS`, one entry per component in `PARTS` (with `pieces` where the pieces differ), `NOT_DRAWN`, how each connected pair attaches (`JOINS`), the run steps (`RUN`), the fitting order (`ORDER`), the glossary (`GLOSSARY`), and the sub-part sheets (`SUBDOCS`, `SUBMAP`). A pair in `connects` with no join, or a join for parts that do not connect, is reported in the browser console |
| [`joints.js`](joints.js) | The Install reference: `RELEASE` (status, revision, date), `GROUPS`, and `JOINTS`, one entry per physical vacuum joint with its ID, two ends, the drawn pieces, its kit (each item a sheet in `SUBDOCS`, a quantity for that one joint, fitted or single-use, and the drawn sub-part it is counted from) and the fields awaiting owner data |
| [`voice.js`](voice.js) | Voice control's brain, with no DOM or three.js in it: spoken aliases for each part, the transcript-to-action parser, and question answering retrieved from the part documentation in `parts.js` |
| [`hand.js`](hand.js) | Hand control's brain, with no DOM or three.js in it: MediaPipe landmarks in, semantic gesture events out (hover, pinch, pan, zoom, back, swipe), with smoothing, pinch hysteresis, setup profiles and calibration bounds |
| [`PLAN.md`](PLAN.md) | The first critique and plan for Inspect; its three phases are done |
| [`PLAN-2.md`](PLAN-2.md) | The next plan, from an eight-critic review panel: inspecting small parts, Stark-style, and showing where they go; Phases 0 to 3 are done. Its record is in [`review-panel/`](review-panel/) |
| [`PLAN-3.md`](PLAN-3.md) | Historical: the guided analysis that phase 1 removed, with the control inventory it used |
| [`PLAN-4.md`](PLAN-4.md) | Next, waiting for inputs: the owner's drawings and data for the TU/e machine, then CAD and simulation export (GLB, STL, MuJoCo, STEP). Received drawings go in `private/`, which git ignores |
| [`review-panel/guide-check/`](review-panel/guide-check/README.md) | The viewport example on desktop, with reduced motion and on a phone: 61 checks |
| [`review-panel/strip-check/`](review-panel/strip-check/README.md) | Top bar, tool bar, panel, search, inspection, sheets, keyboard, touch and layout: 5,366 checks |
| [`review-panel/install-check/`](review-panel/install-check/README.md) | Install: joint data, kit arithmetic, screen, keyboard, layouts, print and PDFs: 111 checks |
| [`review-panel/lawson-check/`](review-panel/lawson-check/README.md) | The Lawson chart tab in every theme, on desktop and phone: 54 checks |
| [`review-panel/desk-check/`](review-panel/desk-check/README.md) | How a run works and old desk links: 28 checks |
| [`review-panel/voice-check/`](review-panel/voice-check/README.md) | Voice commands and grounded questions, desktop and phone: 22 checks each |
| [`review-panel/hand-check/`](review-panel/hand-check/README.md) | Hand gestures from synthetic landmarks on desktop and phone |
| [`docs/user-guide.pdf`](docs/user-guide.pdf) | The user guide. [`docs/guide/`](docs/guide/README.md) has its page, the scenarios its screenshots are taken from, and how to print it again |

## Sources

| Id | Source | Used for |
| --- | --- | --- |
| S1 | [minitmak.com](https://www.minitmak.com/) | Vessel quarters and ring, port counts, TF turns, cable and current, PF and satellite coils, supplies, discharge, diagnostics, software |
| S2 | [minitmak.com/specification](https://www.minitmak.com/specification) | R₀ and a, TF field, PF control, solenoid drive, gases, plasma temperature, envelope |
| S3 | [rideosystems.biz/technology](https://www.rideosystems.biz/technology) | Confirms S2's headline numbers on the overview: R₀ and a, the TF field, the plasma, the envelope |
| S4 | [P. Apte, "The Minimak. Design, Build and Operation", Univ. of Manchester webinar, Oct 2025 (PDF)](https://www.minitmak.com/_files/ugd/5de522_5cee74b6dc514f1eb1a3fee4cb50b9e4.pdf) | Construction (TIG welds, ConFlat, leak test, copper TF formers, metal PF formers), pump and gauge, 40 A supplies, 4 kV glow supply, PLC, software, operating fields, upgrades. Its photos set most of the proportions |
| S5 | [Kurt J. Lesker, ConFlat technical notes](https://www.lesker.com/newweb/flanges/flanges_technicalnotes_conflat_1.cfm) | CF flange sizes |
| S6 | [Wikipedia, Vacuum flange](https://en.wikipedia.org/wiki/Vacuum_flange) | How CF and KF joints seal |
| S7 | [MKS, Mini-Convectron gauge](https://www.mks.com/p/275600-0-GD-T) | The Convectron gauge family and its range |
| S8 | [minimak-groundwork](https://github.com/HaoPhuc/minimak-groundwork) | Background, not cited by any row: TU/e context and the Langmuir fit script |
| S9 | [MBE-Komponenten, flange, gasket and tube dimensions](https://www.mbe-komponenten.de/service/flange-gasket/) | Every CF flange, port tube, gasket and bolt hole in the model and on the sheets |
| S10 | [Kurt J. Lesker, Kodial CF viewports](https://www.lesker.com/viewports/viewports-cf-flanged-kodial-glass.cfm) | Viewport glass, view diameter, thickness, Kovar seal, bake-out |
| S11 | [Kurt J. Lesker, KF technical notes](https://www.lesker.com/newweb/flanges/flanges_technicalnotes_kf_1.cfm) | How a KF joint goes together: centring ring and O-ring, the clamp on the flanges’ chamfered backs. Its dimension figure is not in its text, so the KF sizes are the drawing’s |
| S12 | [Thorlabs, B9090B Nexus breadboard](https://www.thorlabs.com/item/B9090B) | The table top: 900 × 900 × 110 mm, 5 mm stainless skins, steel honeycomb core, black side trim, 1296 M6 holes on 25 mm with a 12.5 mm border, 92.5 kg |
| S13 | [Thorlabs, PFR9090-8 rigid frame](https://www.thorlabs.com/item/PFR9090-8) | The table's frame: 800 mm high, 100 mm legs 670 mm long, rails and cross bars, levelling pads and feet of 65 mm ±15 mm, 700 kg load |

## How true it is

Every part has a basis, shown as the dot in the tree:

- **Spec** (filled dot): the number or placement is published. R₀ 230 mm, a 75 mm, four 150 mm elbows, 8 TF coils × 50 turns of 6 mm cable up to 40 A, 3 viewing + 1 vacuum + 4 diagnostic ports, the 90 × 90 × 160 cm envelope. The optical table: a Thorlabs B9090B Nexus breadboard on a PFR9090-8 rigid frame (S12, S13), identified from its name plates and frame in the photos.
- **Photo** (half dot): scaled or placed from the webinar photos. The joints sit on the diagonals, clamped to four aluminium corner posts. The TF formers have fold-out copper tabs. The PF1/PF2 windings and leads are on a white central former. The satellite coils are hose-wound rings; with PF1 and PF2 they are the four PF coils. The gauge and gas stack is on top of the back quarter. The control drawer, the coil-supply chassis and the pump are under the table.
- **Assumed** (ring): placed where plausible. These are the solenoid's position, the HV supply, the gas valve, the Langmuir probe, the webcam and the spectrometer.

The flange sizes (DN160CF joints, DN100CF lateral ports, DN40CF top and bottom ports, ≈DN63CF gauge port, and the front port's zero-length reducer to a DN63CF viewport, as a photo shows it) are drawn to the MBE-Komponenten CF table (S9) and match the bolt counts in the photos. Every sealing face has its knife edge and gasket recess at the S9 diameters, and every one of the 18 CF joints has its copper gasket. Bolts are drawn at their stock length (the grip, a nut and two threads, rounded up), with nuts on every through-bolted joint; only the DN40 holes on the gauge stack's reducer and the DN63 holes on the front port's reducer are tapped. The KF joints (the gauge on its KF16 adaptor, the bellows hose at the pump port and the pump) are drawn as two flanges, a centring ring with its O-ring, and a clamp; their sizes are the usual ISO-KF ones, marked "assumed", as no SPM1 KF part is published. The vessel is drawn as a 154 × 2 mm DN160CF tube, so its 150 mm bore gives the published 75 mm minor radius. Derived numbers in the inspector (vessel volume, field on axis, cable per coil) are marked "derived", and numbers picked for the drawing are marked "assumed".

To correct the model at the kickoff, change `D` at the top of `device.js` and the `basis` and spec rows in `parts.js`.

<!-- fusion-anatomy-machines:start -->
## All Fusion Anatomy machines

This repository is one machine in the [Fusion Anatomy Hub](https://github.com/HaoPhuc/fusion-anatomy-hub). Shared viewer code lives in [fusion-anatomy-frame](https://github.com/HaoPhuc/fusion-anatomy-frame), and the build skill is [fusion-machine-anatomy](https://github.com/HaoPhuc/fusion-machine-anatomy).

- [C-2W](https://github.com/HaoPhuc/c-2w-anatomy)
- [DIII-D](https://github.com/HaoPhuc/diii-d-anatomy)
- [EU-DEMO](https://github.com/HaoPhuc/eu-demo-anatomy)
- [FuZE](https://github.com/HaoPhuc/fuze-anatomy)
- [GDT](https://github.com/HaoPhuc/gdt-anatomy)
- [ITER](https://github.com/HaoPhuc/iter-anatomy)
- [JET](https://github.com/HaoPhuc/jet-anatomy)
- [JT-60SA](https://github.com/HaoPhuc/jt-60sa-anatomy)
- [LHD](https://github.com/HaoPhuc/lhd-anatomy)
- [Magnum-PSI](https://github.com/HaoPhuc/magnum-psi-anatomy)
- [MAST Upgrade](https://github.com/HaoPhuc/mast-u-anatomy)
- **[MinimaK SPM1](https://github.com/HaoPhuc/minimak-spm1-anatomy) (this repository)**
- [NIF](https://github.com/HaoPhuc/nif-anatomy)
- [OMEGA](https://github.com/HaoPhuc/omega-anatomy)
- [Polaris](https://github.com/HaoPhuc/polaris-anatomy)
- [RFX-mod](https://github.com/HaoPhuc/rfx-mod-anatomy)
- [SPARC](https://github.com/HaoPhuc/sparc-anatomy)
- [SSPX](https://github.com/HaoPhuc/sspx-anatomy)
- [STEP](https://github.com/HaoPhuc/step-anatomy)
- [Wendelstein 7-X](https://github.com/HaoPhuc/wendelstein-7x-anatomy)
- [WEST](https://github.com/HaoPhuc/west-tokamak-anatomy)
- [Z Machine](https://github.com/HaoPhuc/z-machine-anatomy)
- [ZETA](https://github.com/HaoPhuc/zeta-anatomy)

<!-- fusion-anatomy-machines:end -->
