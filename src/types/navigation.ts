export interface NavItem {
  label: string
  path: string
  description?: string
}

export interface NavDropdownItem extends NavItem {
  category?: string
}

export interface PrimaryNavItem extends NavItem {
  children?: NavDropdownItem[]
}

export interface FooterColumn {
  heading: string
  links: NavItem[]
}

export interface SocialLinkItem {
  label: string
  href: string
  platform: 'linkedin' | 'github' | 'x'
}
