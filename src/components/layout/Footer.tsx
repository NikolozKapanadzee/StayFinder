import { Link } from 'react-router-dom'
import { Building2, Mail, MapPin, Phone } from 'lucide-react'

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-primary text-white">
      <div className="container-app grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-accent-light">
              <Building2 className="h-5 w-5" />
            </span>
            <span className="font-display text-2xl">StayFinder</span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-white/70">
            Discover premium apartments worldwide. Curated stays, seamless booking, unforgettable
            travel.
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-accent-light">
            Explore
          </h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <Link to="/search" className="hover:text-white">
                All apartments
              </Link>
            </li>
            <li>
              <Link to="/search?destination=Paris" className="hover:text-white">
                Paris
              </Link>
            </li>
            <li>
              <Link to="/search?destination=Tokyo" className="hover:text-white">
                Tokyo
              </Link>
            </li>
            <li>
              <Link to="/search?destination=Barcelona" className="hover:text-white">
                Barcelona
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-accent-light">
            Company
          </h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <Link to="/login" className="hover:text-white">
                Admin portal
              </Link>
            </li>
            <li>
              <a href="#benefits" className="hover:text-white">
                Why StayFinder
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-white">
                Guest stories
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-accent-light">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-accent-light" />
              hello@stayfinder.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-accent-light" />
              +1 (800) 555-0199
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent-light" />
              Boston, MA
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} StayFinder. All rights reserved.
      </div>
    </footer>
  )
}
