import type { Metadata } from "next";
import "./globals.css";

// Link previews (iMessage, Slack, LinkedIn...) need full addresses, so image
// paths below are resolved against the live www site.
const previewImage = { url: "/og-image-mk-logo.png", width: 1200, height: 630, alt: "MK logo" };

export const metadata: Metadata = {
  metadataBase: new URL("https://www.maxbkelly.com"),
  title: "Maximilian Kelly",
  icons: {
    icon: [{ url: "/favicon-mk-logo.svg", type: "image/svg+xml" }, { url: "/favicon-mk-logo.ico", sizes: "16x16 32x32 48x48" }],
    apple: "/apple-touch-icon-mk-logo.png",
  },
  openGraph: { title: "Maximilian Kelly", siteName: "Maximilian Kelly", url: "/", type: "website", images: [previewImage] },
  twitter: { card: "summary_large_image", title: "Maximilian Kelly", images: [previewImage.url] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* Cloudflare Web Analytics: cookie-free visitor counts. The token
            is public by design. Installed by hand because automatic
            injection doesn't reach this Worker-served site. */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "ed4b5db3d8df4a3baf24f9f949473717"}'
        />
        {/* Umami: cookie-free visitors plus project events (see
            trackProjectEvent). Only reports from the live www address, so
            local copies never count. The website ID is public by design. */}
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="e9d36ecc-d299-441e-8a29-8cad258cf9fd"
          data-domains="www.maxbkelly.com"
        />
      </body>
    </html>
  );
}
