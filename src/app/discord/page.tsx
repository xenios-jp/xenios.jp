import type { Metadata } from "next";
import { DISCORD_URL } from "@/lib/constants";

// The app, README and issue forms link here, so a new invite only has to be set
// in DISCORD_URL. GitHub Pages has no server redirects.
export const metadata: Metadata = {
  title: "Discord",
  description: "Join the XeniOS Discord.",
  robots: { index: false },
};

export default function DiscordPage() {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <meta httpEquiv="refresh" content={`0;url=${DISCORD_URL}`} />
      <p className="text-text-secondary">
        Opening Discord.{" "}
        <a className="text-accent underline" href={DISCORD_URL}>
          Join here if nothing happens.
        </a>
      </p>
    </div>
  );
}
