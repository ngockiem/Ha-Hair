import type { Metadata } from "next";
import { Cormorant_Garamond, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { DemoNotice } from "@/components/DemoNotice";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://toc-ha.nklamweb.com"),
  title: "Hạ Studio — Tóc xinh · Đồng Xoài",
  description:
    "Hạ Studio — Tóc xinh tại 128 Đường Hùng Vương, Đồng Xoài. Cắt thiết kế cá nhân hóa, nhuộm phủ bóng thảo mộc, uốn lơi sóng lụa và gội dưỡng sinh thư giãn.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Hạ Studio",
    title: "Hạ Studio — Tóc xinh · Đồng Xoài",
    description:
      "Chăm chút mái tóc tự nhiên, nhẹ nhàng và tôn đường nét riêng của bạn tại 128 Đường Hùng Vương, Đồng Xoài.",
    images: [
      {
        url: "/images/hero_lookbook_lob_layer_front_1440x1075_3x.webp",
        width: 1440,
        height: 1075,
        alt: "Hạ Studio — Tóc xinh · Đồng Xoài",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hạ Studio — Tóc xinh · Đồng Xoài",
    description:
      "Cắt thiết kế cá nhân hóa, nhuộm thảo mộc hữu cơ, uốn lơi sóng lụa và gội dưỡng sinh tại Đồng Xoài.",
    images: ["/images/hero_lookbook_lob_layer_front_1440x1075_3x.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
};

const salonJsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "Hạ Studio — Tóc xinh",
  description:
    "Salon tóc boutique tại Đồng Xoài chuyên cắt thiết kế cá nhân hóa, nhuộm phủ bóng thảo mộc, uốn lơi sóng lụa và gội dưỡng sinh.",
  url: "https://toc-ha.nklamweb.com",
  telephone: "+842713894210",
  priceRange: "250.000đ - 3.400.000đ",
  address: {
    "@type": "PostalAddress",
    streetAddress: "128 Đường Hùng Vương, Phường Bình Phước",
    addressLocality: "Đồng Xoài",
    addressRegion: "Đồng Nai",
    addressCountry: "VN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:30",
      closes: "20:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${beVietnam.variable}`}
    >
      <body className="luxury-alabaster-bg text-espresso font-body antialiased selection:bg-brass-tint selection:text-on-brass-tint">
        {/* Structured Data for HairSalon SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(salonJsonLd) }}
        />

        {/* Reusable SVG Clip-Paths for Editorial Portrait Shapes */}
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          className="absolute pointer-events-none"
        >
          <defs>
            <clipPath id="svg-clip-arch" clipPathUnits="objectBoundingBox">
              <path d="M 0,1 L 0,0.34 C 0,0.12 0.2,0 0.5,0 C 0.8,0 1,0.12 1,0.34 L 1,1 Z" />
            </clipPath>
            <clipPath id="svg-clip-petal" clipPathUnits="objectBoundingBox">
              <path d="M 0.08,0.12 C 0.35,-0.02 0.86,0.02 0.96,0.28 C 1.04,0.54 0.92,0.92 0.54,0.98 C 0.18,1.03 -0.02,0.78 0.01,0.42 C 0.02,0.26 0.04,0.16 0.08,0.12 Z" />
            </clipPath>
            <clipPath id="svg-clip-pebble" clipPathUnits="objectBoundingBox">
              <path d="M 0.18,0.04 C 0.45,-0.03 0.88,0.05 0.96,0.32 C 1.04,0.58 0.9,0.94 0.62,0.98 C 0.32,1.02 0.03,0.84 0.01,0.52 C -0.01,0.24 0.06,0.08 0.18,0.04 Z" />
            </clipPath>
            <clipPath id="svg-clip-chamfer" clipPathUnits="objectBoundingBox">
              <polygon points="0,0.08 0.08,0 1,0 1,0.92 0.92,1 0,1" />
            </clipPath>
            <clipPath
              id="svg-clip-tilted-oval"
              clipPathUnits="objectBoundingBox"
            >
              <path d="M 0.04,0.22 C 0.04,0.04 0.28,0 0.5,0 C 0.78,0 0.97,0.06 0.97,0.32 L 0.97,0.82 C 0.97,0.96 0.82,1 0.5,1 C 0.18,1 0.03,0.94 0.03,0.72 Z" />
            </clipPath>
            <clipPath
              id="svg-clip-ribbon-wave"
              clipPathUnits="objectBoundingBox"
            >
              <path d="M 0.14,0.02 C 0.42,-0.02 0.82,0.08 0.96,0.26 C 1.03,0.46 0.94,0.78 0.76,0.94 C 0.52,1.04 0.14,0.96 0.04,0.74 C -0.04,0.52 0.02,0.16 0.14,0.02 Z" />
            </clipPath>
            <clipPath
              id="svg-clip-orchid-petal"
              clipPathUnits="objectBoundingBox"
            >
              <path d="M 0.52,0 C 0.82,0.01 1,0.24 0.98,0.54 C 0.96,0.82 0.76,0.99 0.46,1 C 0.16,1 0,0.82 0.02,0.52 C 0.04,0.24 0.24,0.02 0.52,0 Z" />
            </clipPath>
            <clipPath
              id="svg-clip-merged-back"
              clipPathUnits="objectBoundingBox"
            >
              <path d="M 0.56,1 C 0.55,0.72 0.65,0.48 0.82,0.42 C 0.90,0.39 0.96,0.38 1,0.38 L 1,1 Z" />
            </clipPath>
            <clipPath
              id="svg-clip-lotus-bloom"
              clipPathUnits="objectBoundingBox"
            >
              <path d="M 0.5,0 C 0.58,0.09 0.63,0.20 0.64,0.30 C 0.74,0.18 0.86,0.16 0.94,0.26 C 0.89,0.39 0.82,0.48 0.74,0.54 C 0.86,0.50 0.96,0.54 1.0,0.68 C 0.86,0.86 0.68,0.97 0.5,1.0 C 0.32,0.97 0.14,0.86 0.0,0.68 C 0.04,0.54 0.14,0.50 0.26,0.54 C 0.18,0.48 0.11,0.39 0.06,0.26 C 0.14,0.16 0.26,0.18 0.36,0.30 C 0.37,0.20 0.42,0.09 0.5,0 Z" />
            </clipPath>
            <clipPath
              id="svg-clip-couture-arch"
              clipPathUnits="objectBoundingBox"
            >
              <path d="M 0.03,0.36 C 0.03,0.10 0.22,0 0.5,0 C 0.78,0 0.97,0.10 0.97,0.36 L 0.97,0.80 C 0.97,0.94 0.84,1 0.5,1 C 0.16,1 0.03,0.94 0.03,0.80 Z" />
            </clipPath>
            <clipPath
              id="svg-clip-slender-arch"
              clipPathUnits="objectBoundingBox"
            >
              <path d="M 0,0.34 C 0,0.11 0.20,0 0.5,0 C 0.80,0 1,0.11 1,0.34 L 1,0.78 C 1,0.93 0.82,1 0.5,1 C 0.18,1 0,0.93 0,0.78 Z" />
            </clipPath>
          </defs>
        </svg>

        <DemoNotice />
        {children}
      </body>
    </html>
  );
}
