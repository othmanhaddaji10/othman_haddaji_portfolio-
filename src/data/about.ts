export interface GalleryPhotoPlaceholder {
  id: string;
  label: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export const ABOUT_DATA = {
  sectionLabel: "01 / ABOUT",
  backgroundRow: {
    community: {
      eyebrow: "01",
      title: "Community",
      summary: "Club or community involvement placeholder.",
      hoverDetail: "Hover detail placeholder for community activities and role.",
      logoLabel: "LOGO",
    },
    education: {
      eyebrow: "02",
      title: "Education",
      summary: "Academic program & institution placeholder.",
      hoverDetail: "Hover detail placeholder for degree and coursework focus.",
      logoLabel: "LOGO",
    },
    achievements: {
      eyebrow: "03",
      title: "Achievements",
      summary: "Milestone or recognition placeholder.",
      hoverDetail: "Hover detail placeholder for notable outcomes and highlights.",
      logoLabel: "ICON",
    },
  },
  craft: {
    eyebrow: "CRAFT",
    title: "Craft & Stack",
    introPlaceholder:
      "Professional introduction placeholder outlining core engineering discipline and problem-solving approach.",
    secondaryPlaceholder:
      "Additional description placeholder covering workflow, system architecture, and technical standards.",
    technologies: [
      "Python",
      "JavaScript",
      "React",
      "Java",
      "C#",
      "SQL",
      "Django",
      "PostgreSQL",
      "Git",
      "Next.js",
    ],
  },
  collaboration: {
    eyebrow: "AVAILABILITY",
    title: "Collaboration",
    statusLabel: "Status placeholder",
    description:
      "Availability and collaboration placeholder for upcoming projects and opportunities.",
  },
  location: {
    eyebrow: "LOCATION",
    title: "City, Country",
    coordinates: "00.0000° N, 00.0000° W · UTC+1",
  },
  mindset: {
    eyebrow: "MINDSET",
    title: "Beyond the desk",
    introPlaceholder:
      "Short introduction placeholder framing mindset, discipline, and creative perspective.",
    photos: [
      {
        id: "photo-01",
        label: "01",
        caption: "Photo placeholder 01",
        imageSrc: "/images/about/mindset-01.webp",
        imageAlt: "Vertical photographic placeholder 01",
      },
      {
        id: "photo-02",
        label: "02",
        caption: "Photo placeholder 02",
        imageSrc: "/images/about/mindset-02.webp",
        imageAlt: "Vertical photographic placeholder 02",
      },
      {
        id: "photo-03",
        label: "03",
        caption: "Photo placeholder 03",
        imageSrc: "/images/about/mindset-03.webp",
        imageAlt: "Vertical photographic placeholder 03",
      },
      {
        id: "photo-04",
        label: "04",
        caption: "Photo placeholder 04",
        imageSrc: "/images/about/mindset-04.webp",
        imageAlt: "Vertical photographic placeholder 04",
      },
    ] satisfies GalleryPhotoPlaceholder[],
  },
} as const;
