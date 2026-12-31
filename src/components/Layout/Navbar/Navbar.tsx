import React, { useState } from 'react'
import styles from './Navbar.module.scss'
import { navLinks } from './navData'
import { Twirl as Hamburger } from 'hamburger-react'
import { LuChevronDown } from 'react-icons/lu'

interface NavbarProps {
  currentPath: string
}

interface NavLink {
  title: string
  path?: string
  children?: NavLink[]
}

interface MobileNavProps {
  links: NavLink[]
}

const MobileNavItem: React.FC<{ item: NavLink; depth?: number }> = ({
  item,
  depth = 0,
}) => {
  const [isOpen, setIsOpen] = useState(false)

  if (!item.children) {
    return (
      <a
        href={item.path}
        className={styles.link}
        style={{ paddingLeft: `${1 + depth}rem` }}
      >
        {item.title}
      </a>
    )
  }

  return (
    <div>
      <button
        type='button'
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={styles.accordionButton}
        style={{ paddingLeft: `${1 + depth}rem` }}
      >
        <span>{item.title}</span>
        <LuChevronDown
          className={`${styles.icon} ${isOpen ? styles.open : ''}`}
        />
      </button>

      {isOpen && (
        <div className={styles.accordionContent}>
          {item.children.map((child, idx) => (
            <MobileNavItem key={idx} item={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

const MobileNav: React.FC<MobileNavProps> = ({ links }) => {
  return (
    <nav className={styles.mobileNav}>
      <div className={styles.menu}>
        {links.map((item, idx) => (
          <MobileNavItem key={idx} item={item} />
        ))}
      </div>
    </nav>
  )
}

const Navbar = ({ currentPath }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false)
  // Track which top-level menu is hovered/open (for desktop)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  // Track which submenu inside top-level menu is open (for nested)
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null)

  const handleMouseEnter = (title: string) => {
    setOpenMenu(title)
    setOpenSubMenu(null) // reset sub menu on top menu hover
  }

  const handleMouseLeave = () => {
    setOpenMenu(null)
    setOpenSubMenu(null)
  }

  const handleSubMenuEnter = (title: string) => {
    setOpenSubMenu(title)
  }

  const handleSubMenuLeave = () => {
    setOpenSubMenu(null)
  }

  // Enter and Space send a click with detail 0, and they toggle. A mouse or
  // touch click only opens, because hovering has already opened the menu and
  // a toggle would shut it again.
  const handleMenuClick = (e: React.MouseEvent, title: string) => {
    const close = e.detail === 0 && openMenu === title
    setOpenMenu(close ? null : title)
    setOpenSubMenu(null)
  }

  const handleSubMenuClick = (e: React.MouseEvent, title: string) => {
    const close = e.detail === 0 && openSubMenu === title
    setOpenSubMenu(close ? null : title)
  }

  // True when keyboard focus has moved out of a menu. The hover check keeps a
  // menu open under the mouse, or a click on one of its links would be lost.
  const hasFocusLeft = (e: React.FocusEvent) =>
    !e.currentTarget.contains(e.relatedTarget) &&
    !e.currentTarget.matches(':hover')

  const handleMenuBlur = (e: React.FocusEvent, title: string) => {
    if (openMenu === title && hasFocusLeft(e)) handleMouseLeave()
  }

  const handleSubMenuBlur = (e: React.FocusEvent, title: string) => {
    if (openSubMenu === title && hasFocusLeft(e)) setOpenSubMenu(null)
  }

  // Escape closes the innermost open menu and puts focus on its button.
  const handleEscape = (
    e: React.KeyboardEvent<HTMLElement>,
    isMenuOpen: boolean,
    close: () => void
  ) => {
    if (e.key !== 'Escape' || !isMenuOpen) return
    e.stopPropagation()
    e.currentTarget.querySelector('button')?.focus()
    close()
  }

  return (
    <div className={styles.navbar}>
      <div className={styles.inner}>
        <a href='/' className={styles.logo}>
          <img
            src='/images/DLWD_logo_small.webp'
            width={263}
            height={85}
            alt='Deer Lakes Web Designs'
          />
        </a>
        <div className={styles.hamburger}>
          <Hamburger toggled={isOpen} toggle={setIsOpen} label='Menu' />
        </div>
        {isOpen && <MobileNav links={navLinks} />}
        <nav className={`${styles.links} ${styles.desktopLinks}`}>
          {navLinks.map(link => {
            const hasChildren = !!link.children?.length
            const isMenuOpen = openMenu === link.title

            return (
              <div
                key={link.title}
                className={styles.navItem}
                onMouseEnter={() => handleMouseEnter(link.title)}
                onMouseLeave={handleMouseLeave}
                onBlur={e => handleMenuBlur(e, link.title)}
                onKeyDown={e => handleEscape(e, isMenuOpen, handleMouseLeave)}
              >
                {hasChildren ? (
                  <button
                    type='button'
                    className={styles.link}
                    aria-expanded={isMenuOpen}
                    onClick={e => handleMenuClick(e, link.title)}
                  >
                    {link.title} <LuChevronDown size={16} />
                  </button>
                ) : (
                  <a
                    href={link.path}
                    className={`${styles.link} ${
                      currentPath === link.path ? styles.active : ''
                    }`}
                  >
                    {link.title}
                  </a>
                )}

                {/* First dropdown */}
                {hasChildren && (
                  <div
                    className={`${styles.dropdown} ${
                      isMenuOpen ? styles.open : ''
                    }`}
                  >
                    {link.children!.map(child => {
                      const hasSubChildren = !!child.children?.length
                      const isSubMenuOpen = openSubMenu === child.title

                      return (
                        <div
                          key={child.title}
                          className={styles.dropdownItem}
                          onMouseEnter={() =>
                            hasSubChildren && handleSubMenuEnter(child.title)
                          }
                          onMouseLeave={handleSubMenuLeave}
                          onBlur={e => handleSubMenuBlur(e, child.title)}
                          onKeyDown={e =>
                            handleEscape(e, isSubMenuOpen, handleSubMenuLeave)
                          }
                        >
                          {hasSubChildren ? (
                            <button
                              type='button'
                              className={styles.dropdownLink}
                              aria-expanded={isSubMenuOpen}
                              onClick={e => handleSubMenuClick(e, child.title)}
                            >
                              {child.title} <LuChevronDown size={12} />
                            </button>
                          ) : (
                            <a href={child.path} className={styles.dropdownLink}>
                              {child.title}
                            </a>
                          )}

                          {/* Second dropdown */}
                          {hasSubChildren && (
                            <div
                              className={`${styles.dropdownRight} ${
                                isSubMenuOpen ? styles.open : ''
                              }`}
                            >
                              {child.children!.map(grandchild => (
                                <a
                                  key={grandchild.title}
                                  href={grandchild.path}
                                  className={styles.dropdownLink}
                                >
                                  {grandchild.title}
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

export default Navbar
