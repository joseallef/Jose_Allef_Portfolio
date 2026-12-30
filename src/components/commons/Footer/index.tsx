import { profile, socialLinks } from '@content/home';
import { SocialIcon } from '../SocialIcon';

export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-border py-6">
      <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 md:gap-x-8">
          {socialLinks.map(({ name, url }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center gap-2 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                <SocialIcon name={name} />
                {name}
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
