import { DISCORD_URL, IDEVICE_DISCORD_URL, LOCALDEVVPN_GITHUB_URL } from "@/lib/constants";

interface LocalDevVpnNoticeProps {
  className?: string;
}

const linkClass =
  "text-accent underline decoration-accent/30 underline-offset-2 hover:decoration-accent";

/**
 * LocalDevVPN was removed from the App Store on 2026-12-10. It is still the
 * only way to enable JIT, so every page that mentions it shows this notice.
 */
export function LocalDevVpnNotice({ className = "" }: LocalDevVpnNoticeProps) {
  return (
    <div
      className={`rounded-xl border border-amber-500/40 bg-amber-500/10 p-5 text-[15px] leading-relaxed text-text-primary ${className}`}
    >
      <p className="font-semibold">
        LocalDevVPN is required to enable JIT, and it is no longer on the App
        Store.
      </p>
      <p className="mt-2 text-text-secondary">
        Apple removed LocalDevVPN from the App Store on December 10, 2026. It
        is currently the only way to enable JIT on iPhone and iPad, both for
        XeniOS&apos;s built-in JIT and for StikDebug.
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-text-secondary marker:text-accent">
        <li>
          <strong className="text-text-primary">Downloaded it before?</strong>{" "}
          Download it again from your Apple account: open the App Store, tap
          your account, then Purchased, and find LocalDevVPN. That&apos;s all
          you need.
        </li>
        <li>
          <strong className="text-text-primary">Never had it?</strong> You need
          a paid Apple Developer account to sideload{" "}
          <a
            href={LOCALDEVVPN_GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            LocalDevVPN from GitHub
          </a>{" "}
          with the VPN entitlement it needs; free Apple accounts can&apos;t sign
          that entitlement. This is only for LocalDevVPN: XeniOS itself still
          installs with a free Apple ID.
        </li>
        <li>
          There is currently no other untethered way to enable JIT. Stay tuned
          for updates on{" "}
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            our Discord
          </a>{" "}
          or our partner server,{" "}
          <a
            href={IDEVICE_DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            idevice
          </a>
          .
        </li>
      </ul>
    </div>
  );
}
