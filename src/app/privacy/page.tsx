import type { Metadata } from "next";
import {
  DISCORD_URL,
  EMULATOR_GITHUB_URL,
  XENIA_UPSTREAM_REPO_URL,
} from "@/lib/constants";
import { withCanonical } from "@/lib/metadata";

export const metadata: Metadata = withCanonical(
  {
    title: "Privacy",
    description:
      "How XeniOS handles game libraries, optional online services and diagnostics on the website and in the app.",
  },
  "/privacy"
);

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <section className="hero-gradient border-b border-border pt-20 pb-12 md:pb-14">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary md:text-5xl">
            Privacy
          </h1>
          <p className="mt-2 text-lg text-text-secondary">
            What we collect, how we use it, and what we keep.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-10 space-y-6">
        <section className="rounded-xl border border-border bg-bg-surface p-6 md:p-8">
          <h2 className="text-lg font-semibold text-text-primary">
            Data collected by this website
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
            XeniOS&apos;s website is built with Next.js and includes server-rendered
            pages for content such as credits and license data. We do not require
            account creation, authentication, or profile management.
          </p>
          <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-text-secondary">
            <li>• No names, emails, passwords, or payment details are submitted.</li>
            <li>
              • No user-uploaded files are processed by the website.
            </li>
            <li>• The site does not sell or trade personal data.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-bg-surface p-6 md:p-8">
          <h2 className="text-lg font-semibold text-text-primary">
            Browser-side storage
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
            A theme preference is stored locally in your browser via the embedded
            theme utility so your preferred dark/light mode is remembered on this
            device. This preference is not used to identify you.
          </p>
        </section>

        <section
          id="store"
          className="scroll-mt-24 rounded-xl border border-border bg-bg-surface p-6 md:p-8"
        >
          <h2 className="text-lg font-semibold text-text-primary">
            XeniOS Emulator
          </h2>
          <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-text-secondary">
            <p>
              You can play offline. Your library, settings, local profiles,
              saves and logs stay on your device unless you choose to share or
              sync them. XeniOS reads file metadata and available storage to
              manage imports and saves, and uses system timers for emulation.
              XeniOS does not use advertising trackers.
            </p>
            <p>
              On Apple TV, games and saves are stored in a local cache that tvOS
              can clear when it needs space. The current Apple TV build has no
              project online services or diagnostic uploads.
            </p>
            <p>
              On iPhone, iPad and Mac, Online Features is optional. When enabled, XeniOS requests
              compatibility data and game artwork. Artwork requests can send
              a game identifier and your IP address to image hosts, including
              GitHub. XeniOS also counts active games.
            </p>
            <p>
              Compatibility reports are public. Submitting one publishes the
              game ID, ratings, optional notes and screenshots, device model,
              operating system and app build to the tracker and GitHub. A copy
              may also appear on Discord. Check images for personal details
              before sharing them. Deleting a profile does not remove public
              posts or copies others have made. To request a correction or
              removal, contact the project with the report link.
            </p>
            <p>
              Online profiles use a gamertag, profile identifiers and linked
              devices to support sign-in, friends, invitations and multiplayer.
              System Link can connect directly or through a relay. Other
              players may see your IP address and profile ID. Voice chat uses
              your microphone to send audio to other players when you enable
              it and grant microphone access. Use the player
              card to block or report another player.
            </p>
            <p>
              Turn off Online Features in Settings &gt; Privacy to stop using
              these services. To delete an online account, open its profile
              and choose Delete Account. Removing a profile from one device
              only removes the local copy. Share Diagnostics requires a separate
              choice and can be turned off independently.
            </p>
            <p>
              Your file provider or system backup may sync files you select.
              Delete imported copies in Files or Finder. Files outside the app
              container remain until you remove them separately. Check any log
              you share for private paths, game names and profile information.
            </p>
            <p>
              Apple handles TestFlight crash reports and feedback separately
              and may share them with the developer. See{" "}
              <a className="text-accent underline" href="https://testflight.apple.com/">
                TestFlight and privacy
              </a>. For privacy questions, use the project contact links below.
              Please keep personal data out of public issues.
            </p>
          </div>
        </section>

        <section
          id="app-diagnostics"
          className="scroll-mt-24 rounded-xl border border-border bg-bg-surface p-6 md:p-8"
        >
          <h2 className="text-lg font-semibold text-text-primary">
            Optional XeniOS diagnostics
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
            The XeniOS app can send crash reports and performance
            statistics to help fix problems. It tells you before it sends
            anything, and sends them only while both Online Features and Share
            Diagnostics are on (Settings &gt; Privacy). You can turn
            off Share Diagnostics on its own, or choose Don&apos;t Send
            Diagnostics when the app first asks. Compatibility data and other
            online features keep working.
          </p>

          <h3 className="mt-6 text-[15px] font-semibold text-text-primary">
            What is sent
          </h3>
          <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-text-secondary">
            <li>• Your device model, operating system version and XeniOS version.</li>
            <li>
              • For each game session: the game&apos;s title ID, frame rate,
              load time, shader compiles, CPU time and time spent waiting,
              counts and times of system calls and code compiles (JIT or
              interpreter), GPU errors, time at each temperature state and in
              Low Power Mode, memory use, display settings, patches that
              couldn&apos;t be applied (the patch name, the game&apos;s version and
              why), and how the session ended. These are totals for the session.
            </li>
            <li>
              • Every 5 minutes of play, at most 12 times per game a day: how
              long one frame took to draw, step by step. Numbers only, never
              pictures.
            </li>
            <li>
              • For a crash: the call stack (code locations in XeniOS and in
              system libraries), the faulting address, the game&apos;s title
              ID, and the error message or the reason iOS gave for ending the
              app, with file paths, file names and quoted text removed.
            </li>
          </ul>

          <h3 className="mt-6 text-[15px] font-semibold text-text-primary">
            What is never sent
          </h3>
          <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-text-secondary">
            <li>• Your files, file names or game files.</li>
            <li>• Game code or the contents of game memory.</li>
            <li>
              • Your name, Apple Account, email address, contacts or location.
            </li>
            <li>• A device, install or advertising identifier.</li>
            <li>• Logs, unless you share one yourself.</li>
          </ul>

          <h3 className="mt-6 text-[15px] font-semibold text-text-primary">
            How reports are handled
          </h3>
          <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-text-secondary">
            <li>
              • Reports wait on your device until they are sent. Settings &gt;
              About &gt; Pending Reports shows them as they will be sent, and
              turning either switch off deletes them.
            </li>
            <li>
              • They go to the XeniOS diagnostics server, which runs on{" "}
              <a
                href="https://www.cloudflare.com/privacypolicy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-2 hover:text-accent-hover"
              >
                Cloudflare
              </a>
              . The server doesn&apos;t store your IP address; it uses it only
              to limit how often reports can be sent.
            </li>
            <li>
              • Individual reports are deleted after 90 days. Daily totals per
              game, device type and XeniOS version, and groups of similar
              crashes, are kept longer; they hold nothing about any one person.
            </li>
            <li>
              • Only XeniOS maintainers can see reports. Crash groups may be
              tracked as issues in a private GitHub repository, with their
              counts, XeniOS versions, title IDs and device models.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-bg-surface p-6 md:p-8">
          <h2 className="text-lg font-semibold text-text-primary">
            Third-party services
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
            This website links to external services such as GitHub and Discord
            and may display public repository metadata derived from those
            services. Those services are governed by their own privacy policies.
          </p>
          <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-text-secondary">
            <li>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-2 hover:text-accent-hover"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://discord.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-2 hover:text-accent-hover"
              >
                Discord
              </a>
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-bg-surface p-6 md:p-8">
          <h2 className="text-lg font-semibold text-text-primary">
            Privacy questions and removal requests
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
            Contact the XeniOS maintainers through{" "}
            <a className="text-accent underline" href={DISCORD_URL}>
              the project Discord
            </a>. For a public compatibility report, include its link and explain
            what you want removed. Ask for a private contact before sharing any
            personal information. Never post account credentials or private logs
            in a public channel. Copies made by other people may remain available.
          </p>
          <div className="mt-4 grid gap-2 text-[15px] text-text-secondary">
            <a
              href={EMULATOR_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-2 hover:text-accent-hover"
            >
              XeniOS repository: {EMULATOR_GITHUB_URL}
            </a>
            <a
              href={XENIA_UPSTREAM_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-2 hover:text-accent-hover"
            >
              Upstream org: {XENIA_UPSTREAM_REPO_URL}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
