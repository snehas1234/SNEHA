import { socialLinks } from '../../data/personal'
import { SocialLinks } from '../ui/SocialLinks'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container-page flex flex-col items-center gap-5 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <a href="#home" className="w-fit" aria-label="Sneha S. — back to home">
            <span className="font-display text-2xl leading-none tracking-tight">
              Sneha <em className="text-[#d9b4ca]">S.</em>
            </span>
          </a>
          <p className="text-[0.7rem] text-[#f5edf3]/45">
            © {year} Sneha S. All rights reserved.
          </p>
        </div>

        <SocialLinks links={socialLinks} size="sm" tone="inverse" label="Footer social links" />
      </div>
    </footer>
  )
}
