import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { PAGE_PATHS, type PageId } from '../data/siteContent';

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  page: PageId;
  onNavigate?: (page: PageId) => void;
  children: ReactNode;
}

/**
 * Crawlable anchor using real URLs (/treatment-abroad, /in-kenya, /destinations/india)
 * while intercepting plain left-clicks for instant SPA navigation.
 */
export function AppLink({ page, onNavigate, onClick, children, ...rest }: AppLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  return (
    <a href={PAGE_PATHS[page]} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
