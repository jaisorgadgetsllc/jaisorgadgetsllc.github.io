import type { Product } from "./index";
import { site } from "../site";
// Photos come from the owner's Drive
// `JaisorGadgets/Heltec Power Switch Upgrade/Lum` (processed versions).
// The card is the clip-on-case photo fitted whole over a blurred copy of
// itself, so the switch at the top of the clip isn't cropped off.
// Each gallery photo has a `-hires` tier (2560 px) for the full-screen viewer.
import card from "../../assets/products/power-switch-belt-clip/card.jpg";
import clipOnCase from "../../assets/products/power-switch-belt-clip/clip-on-case.jpg";
import clipOnCaseFull from "../../assets/products/power-switch-belt-clip/clip-on-case-hires.jpg";
import partsTagged from "../../assets/products/power-switch-belt-clip/parts-tagged.jpg";
import partsTaggedFull from "../../assets/products/power-switch-belt-clip/parts-tagged-hires.jpg";
import pdbWired from "../../assets/products/power-switch-belt-clip/pdb-wired.jpg";
import pdbWiredFull from "../../assets/products/power-switch-belt-clip/pdb-wired-hires.jpg";
import pdbCoating from "../../assets/products/power-switch-belt-clip/pdb-coating.jpg";
import pdbCoatingFull from "../../assets/products/power-switch-belt-clip/pdb-coating-hires.jpg";
import gasketPdb from "../../assets/products/power-switch-belt-clip/gasket-pdb.jpg";
import gasketPdbFull from "../../assets/products/power-switch-belt-clip/gasket-pdb-hires.jpg";
import batteryPdb from "../../assets/products/power-switch-belt-clip/battery-pdb.jpg";
import batteryPdbFull from "../../assets/products/power-switch-belt-clip/battery-pdb-hires.jpg";
import batteryTaped from "../../assets/products/power-switch-belt-clip/battery-taped.jpg";
import batteryTapedFull from "../../assets/products/power-switch-belt-clip/battery-taped-hires.jpg";

const product: Product = {
  slug: "power-switch-belt-clip",
  name: "Power Switch Belt Clip Upgrade",
  model: "T114 / T096",
  category: "mesh-cases",
  order: 3,
  status: "coming-soon",
  summary:
    "On/off switch upgrade for the Basic and Weather-Resistant Heltec mesh node cases. A belt clip with a latching push switch and a small power board that switches the battery line.",
  hook: {
    question: "Why add a switch?",
    answer:
      "Off disconnects the battery, so the node stops draining it in storage or shipping. The switch sits in the belt clip on the back of the case, and the clip bolts on in place of the standard one with the same two 25 mm bolts.",
  },
  badges: ["Coming soon", "Both cases", "Open design"],
  prices: [
    { label: "Parts only", price: 5 },
    { label: "Fully soldered", price: 10 },
  ],
  etsyUrl: site.etsyShop,
  card: {
    src: card,
    alt: "Red power-switch belt clip on the back of a black case, held in a hand, with the black push switch at the top of the clip.",
  },
  gallery: [
    {
      src: clipOnCase,
      full: clipOnCaseFull,
      alt: "Red power-switch belt clip bolted to the back of a black case, held in a hand, push switch at the top of the clip.",
    },
    {
      src: partsTagged,
      full: partsTaggedFull,
      alt: "Labeled parts layout. Included: the latching push switch, two JST 1.25 mm leads, the TPU switch gasket, the SNAP Handheld PDB, and the battery layer with its switch wire hole. From your case: the node layer.",
    },
    {
      src: pdbWired,
      full: pdbWiredFull,
      alt: "Power board fixed inside a black case layer, with its battery and node leads soldered on and the switch wires going through the hole above it.",
    },
    {
      src: pdbCoating,
      full: pdbCoatingFull,
      alt: "Wired power board in a black case layer beside a bottle of conformal coating and a bare board.",
    },
    {
      src: gasketPdb,
      full: gasketPdbFull,
      alt: "Blue case layer and belt clip with the TPU switch gasket, the switch wires running from the clip to the power board.",
    },
    {
      src: batteryPdb,
      full: batteryPdbFull,
      alt: "Battery seated in a blue case layer, the power board on top of it with the battery, node and switch leads.",
    },
    {
      src: batteryTaped,
      full: batteryTapedFull,
      alt: "3000 mAh battery in a green case layer with the belt clip fitted, the leads and board held down with green electrical tape.",
    },
  ],
  specs: [
    { label: "Fits", value: "Basic and Weather-Resistant cases, Heltec `T114` or `T096`" },
    { label: "Switch", value: "Latching push switch, in the belt clip" },
    { label: "Switched line", value: "Battery + only; − runs straight through" },
    { label: "Power board", value: "SNAP Handheld PDB, 20 × 10 mm, 2 × M2 holes" },
    { label: "Current", value: "About 5 A (1 oz copper)" },
    { label: "Protection", value: "None: no fuse, reverse-battery or short-circuit protection" },
    { label: "Seal", value: "TPU 95A switch gasket (Weather-Resistant case)" },
    { label: "Mounting", value: "2 × M3 × 25 mm bolts, in place of the standard clip" },
    { label: "Install", value: "Soldering required" },
  ],
  body: [
    { kind: "heading", text: "How it works" },
    "A latching push switch sits in the back of the belt clip. Inside the case, the SNAP Handheld PDB, a 20 × 10 mm power board, joins the battery, the node and the switch with JST plugs, so the battery wire is never cut. Only the + line runs through the switch; the − side runs straight through. Off disconnects the battery completely.",
    {
      kind: "table",
      caption: "+ pads on top, − pads on the bottom, as printed on the board.",
      head: ["Pad", "Top (+)", "Bottom (−)"],
      rows: [
        ["BAT", "Battery +", "Battery −"],
        ["SW", "Switch wire", "Switch wire (either way round)"],
        ["OUT", "Node + (switched)", "Node −"],
      ],
    },
    { kind: "heading", text: "For both cases" },
    {
      kind: "list",
      items: [
        "*Weather-Resistant case.* The switch wires pass through a TPU 95A gasket on the back of the clip, which seals them.",
        "*Basic case.* The same clip, without the gasket. The Basic case is not sealed.",
      ],
    },
    { kind: "heading", text: "List of parts" },
    {
      kind: "table",
      caption:
        "Option: depends on whether you are upgrading from the standard belt clip or from a case with no belt clip.",
      head: ["Qty", "Part", "Kit"],
      rows: [
        ["1", "Belt clip, switch version (PETG)", "Included"],
        ["1", "TPU 95A switch gasket (Weather-Resistant case)", "Included"],
        ["1", "SNAP Handheld PDB power board ([link](https://github.com/jaisor/SNAP_Handheld_PDB))", "Included"],
        ["2", "JST 1.25 mm leads: battery and node", "Included"],
        ["1", "Latching push switch", "Included"],
        ["1", "Battery layer with a wire hole", "Included"],
        ["2", "M3 × 25 mm bolts for the clip", "Option"],
      ],
    },
    "Not on Etsy yet. Two options are planned: parts only, or fully soldered. Tools: soldering iron and solder, flush cutters, 2.5 mm hex driver.",
    { kind: "heading", text: "Installing it" },
    {
      kind: "steps",
      items: [
        {
          title: "Solder the leads",
          text: "Solder the JST 1.25 mm leads for the battery (BAT) and the node (OUT), and two wires to the SW pads for the switch. Mind the polarity printed on the board.",
        },
        {
          title: "Wire the switch",
          text: "Feed the switch wires through the hole in the clip (and the TPU gasket on the Weather-Resistant case). Trim them to about 20 mm and solder them to the switch.",
        },
        {
          title: "Bolt the clip, place the battery",
          text: "Bolt the clip through the body. Seat the battery, lay out the cables and the board, and hold them with a piece of electrical tape.",
        },
        {
          title: "Add the node layer",
          text: "Connect the power and the antenna to the node. Antenna first.",
        },
        {
          title: "Final check",
          text: "No pinched wires, the node lies flat, and the switch turns it on and off. Snug the bolts evenly; don't over-tighten.",
        },
      ],
    },
    "The guides below have photos for each step.",
    {
      kind: "warn",
      label: "Check polarity",
      text: "Unplug the battery before soldering. JST 1.25 mm leads have no standard colors or pin order: meter every lead, so the battery's + reaches the node's + pin. The board has no fuse or protection, so use a protected cell.",
    },
    {
      kind: "note",
      label: "Charging",
      text: "Charge with the switch on. Off disconnects the battery, so it can't charge. While plugged in, the node runs from USB power alone. Switch it off for storage or shipping.",
    },
    {
      kind: "warn",
      label: "Antenna first",
      text: "Never power the radio without its antenna connected. Transmitting without an antenna can damage the radio.",
    },
  ],
  guides: ["switch-clip-upgrade", "switch-clip"],
  openDesign: {
    makerworld: "https://makerworld.com/en/models/3045205",
    github: "https://github.com/jaisor/SNAP_Handheld_PDB",
  },
};

export default product;
