import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { siteContact, type Notice } from "@/lib/data";

type NoticeBarProps = {
  notices: Notice[];
  collapsed?: boolean;
};

export default function NoticeBar({ notices, collapsed = false }: NoticeBarProps) {
  const hasNotices = notices.length > 0;
  const hasContact = Boolean(siteContact.phone || siteContact.email);

  if (!hasNotices && !hasContact) return null;

  // Repeat the list once so the scroll loops without a gap
  const items = [...notices, ...notices];

  return (
    <div
      className={`overflow-hidden bg-[#08314A] text-white transition-[height,opacity] duration-300 ${
        collapsed ? "h-0 opacity-0" : "h-9 opacity-100"
      }`}
      aria-hidden={collapsed}
    >
      <div className="mx-auto flex h-9 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: notice label + scrolling text */}
        {hasNotices ? (
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <Link
              href="/news"
              className="flex shrink-0 items-center gap-1.5 rounded bg-[#4CAF50] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              Notice
            </Link>

            <div className="relative min-w-0 flex-1 overflow-hidden" aria-label="Latest notices">
              <div className="notice-marquee flex w-max">
                {items.map((notice, index) => {
                  const isCopy = index >= notices.length;
                  return (
                    <Link
                      key={`${notice.id}-${index}`}
                      href={notice.href ?? "/news"}
                      className="mr-12 whitespace-nowrap text-xs text-white/85 transition-colors hover:text-white sm:text-sm"
                      aria-hidden={isCopy}
                      tabIndex={isCopy ? -1 : undefined}
                    >
                      {notice.text}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1" />
        )}

        {/* Right: phone + email (hidden on small screens) */}
        {hasContact && (
          <div className="hidden shrink-0 items-center gap-5 border-l border-white/15 pl-5 text-xs text-white/80 md:flex">
            {siteContact.phone && (
              <a
                href={`tel:${siteContact.phone.replace(/[^\d+]/g, "")}`}
                className="flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{siteContact.phone}</span>
              </a>
            )}
            {siteContact.email && (
              <a
                href={`mailto:${siteContact.email}`}
                className="flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{siteContact.email}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}