import Link from 'next/link'

type FooterLinkItem = { label: string; href: string }

type FooterColumn = { title: string; links: ReadonlyArray<FooterLinkItem> }

const FOOTER_COLUMNS: ReadonlyArray<FooterColumn> = [
  {
    title: 'Product',
    links: [
      { label: 'Download', href: 'https://my.inkdrop.app/download/' },
      { label: 'Features', href: 'https://www.inkdrop.app/features' },
      { label: 'Plugins', href: 'https://my.inkdrop.app/plugins' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/' },
      { label: 'API docs', href: 'https://developers.inkdrop.app/' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Forum', href: 'https://forum.inkdrop.app/' },
      { label: 'Release notes', href: 'https://forum.inkdrop.app/c/announcements/' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Blog', href: 'https://www.devas.life/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@craftzdog' },
      { label: 'Discord', href: '/start-guide/join-discord-server' },
      { label: '𝕏', href: 'https://x.com/inkdrop_app' },
      { label: 'Bluesky', href: 'https://bsky.app/profile/devaslife.bsky.social' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: '特定商取引法に基づく表記', href: '/notation' },
    ],
  },
]

/** The site is prerendered, so this is the build year. */
const COPYRIGHT_YEAR = new Date().getFullYear()

const isExternalLink = (href: string) => href.startsWith('http')

const externalLinkProps = (href: string) =>
  isExternalLink(href) ? ({ target: '_blank', rel: 'noreferrer' } as const) : {}

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className="text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300"
    {...externalLinkProps(href)}
  >
    {children}
  </Link>
)

/** Site-wide footer: link columns and copyright. */
export const Footer = () => (
  <footer className="relative border-t border-slate-200 bg-white pt-12 pb-16 text-sm dark:border-slate-800 dark:bg-slate-900">
    <div className="mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8 xl:px-12">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-8">
        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="mb-3 font-proxyma font-bold text-slate-900 dark:text-white">
              {column.title}
            </h3>
            <ul className="grid gap-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mt-12 text-xs text-slate-500 dark:text-slate-400">
        &copy; {COPYRIGHT_YEAR} Takuya Matsuyama
      </div>
    </div>
  </footer>
)
