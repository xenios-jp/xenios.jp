import type { Metadata } from "next";

// The app links here when a release has no link of its own. GitHub Pages has no
// server redirects.
export const metadata: Metadata = {
  title: "Download",
  description: "Download XeniOS for iPhone, iPad, or Mac.",
  robots: { index: false },
};

export default function DownloadsPage() {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <meta httpEquiv="refresh" content="0;url=/download" />
      <p className="text-text-secondary">
        Opening the download page.{" "}
        <a className="text-accent underline" href="/download">
          Open it here if nothing happens.
        </a>
      </p>
    </div>
  );
}
