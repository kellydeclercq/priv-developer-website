import {
  Link as RouterLink,
  NavLink as RouterNavLink,
  type LinkProps,
  type NavLinkProps,
} from 'react-router'
import { useLocalizePath } from './hooks.ts'

// Drop-in replacements for React Router's Link and NavLink on the public pages: they keep the
// visitor in their language, so `to="/projects"` points to /nl/projects on a Dutch page.

type Localized<P> = Omit<P, 'to'> & { to: string }

export function Link({ to, ...props }: Localized<LinkProps>) {
  return <RouterLink to={useLocalizePath()(to)} {...props} />
}

export function NavLink({ to, ...props }: Localized<NavLinkProps>) {
  return <RouterNavLink to={useLocalizePath()(to)} {...props} />
}
