/**
 * Downloadable guide PDFs. Files live in `public/guides/` so their URLs
 * are stable (printed QR codes and Etsy messages can point at them) and
 * Vite does not fingerprint them. Products reference guides by id.
 */
export type GuideId =
  | "t114-case"
  | "t096-case"
  | "t114-basic-case"
  | "t096-basic-case"
  | "switch-clip"
  | "switch-clip-upgrade"
  | "snap-2x200ma"
  | "snap-power-controller";

export interface Guide {
  id: GuideId;
  title: string;
  /** What the guide covers, one line. */
  description: string;
  href: string;
  pages: number;
  sizeLabel: string;
}

export const guides: Guide[] = [
  {
    id: "t114-case",
    title: "Weather-Resistant Case Assembly Guide: Heltec T114",
    description:
      "Parts list, exploded view and 6-step assembly with photos. Includes GPS (L76K) placement.",
    href: "/guides/t114-weather-resistant-case-assembly-guide.pdf",
    pages: 2,
    sizeLabel: "1.3 MB",
  },
  {
    id: "t096-case",
    title: "Weather-Resistant Case Assembly Guide: Heltec T096",
    description:
      "Parts list, exploded view and 6-step assembly with photos. Also fits the Heltec Tracker V2.",
    href: "/guides/t096-weather-resistant-case-assembly-guide.pdf",
    pages: 2,
    sizeLabel: "1.7 MB",
  },
  {
    id: "t114-basic-case",
    title: "Basic Case Assembly Guide: Heltec T114",
    description:
      "Parts and tools photo, 4-step assembly with labeled photos. Includes GPS (L76K) placement.",
    href: "/guides/t114-basic-case-assembly-guide.pdf",
    pages: 2,
    sizeLabel: "1.1 MB",
  },
  {
    id: "t096-basic-case",
    title: "Basic Case Assembly Guide: Heltec T096",
    description: "Parts and tools photo, 4-step assembly with labeled photos.",
    href: "/guides/t096-basic-case-assembly-guide.pdf",
    pages: 2,
    sizeLabel: "1.1 MB",
  },
  {
    id: "switch-clip",
    title: "Belt Clip with Power Switch Assembly Guide",
    description:
      "Parts list and wiring for the power-switch belt clip, with photo steps for the Basic and Weather-Resistant cases. Soldering required.",
    href: "/guides/switch-belt-clip-assembly-guide.pdf",
    pages: 3,
    sizeLabel: "0.9 MB",
  },
  {
    id: "switch-clip-upgrade",
    title: "Power Switch Belt Clip Upgrade Guide: Weather-Resistant Case",
    description:
      "Labeled parts photo, how the power board connects and safety, then 5 photo steps to fit the switch clip and gasket.",
    href: "/guides/weatherproof-switch-belt-clip-upgrade-guide.pdf",
    pages: 2,
    sizeLabel: "1.1 MB",
  },
  {
    id: "snap-2x200ma",
    title: "SNAP v1.2 Assembly Guide: 2x200mA",
    description:
      "Parts and tools, a labeled component map and 9 photo steps: panels, antenna, wiring, test and sealing.",
    href: "/guides/snap-2x200ma-assembly-guide.pdf",
    pages: 2,
    sizeLabel: "1.1 MB",
  },
  {
    id: "snap-power-controller",
    title: "SNAP Power Controller Connection Guide",
    description:
      "Pinout and polarity for every connector, an example solar mesh node build, and the connection order.",
    href: "/guides/snap-power-controller-connection-guide.pdf",
    pages: 2,
    sizeLabel: "2.3 MB",
  },
];

export const guideById = new Map(guides.map((g) => [g.id, g]));
