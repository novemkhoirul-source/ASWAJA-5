import React from 'react';

export const MosqueDomeMark: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 6C30.3 9.2 30.3 12.2 32 14C33.7 12.2 33.7 9.2 32 6Z"
      fill="#D97706"
    />
    <path
      d="M32 14C20 18 14 27 14 36H50C50 27 44 18 32 14Z"
      fill="#047857"
    />
    <rect x="12" y="36" width="40" height="6" rx="2" fill="#065F46" />
    <path
      d="M16 42H48V56H16V42Z"
      fill="#ECF5F0"
      stroke="#047857"
      strokeWidth="2.5"
    />
    <path
      d="M27 56V47C27 44.2 29.2 42 32 42C34.8 42 37 44.2 37 47V56H27Z"
      fill="#D97706"
    />
    <circle cx="32" cy="27" r="3" fill="#FDE68A" />
  </svg>
);

export const RewardSvgIcon: React.FC<{ iconKey: string; className?: string }> = ({
  iconKey,
  className = 'w-12 h-12',
}) => {
  switch (iconKey) {
    case 'star_crest':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="26" fill="#ECFDF5" stroke="#047857" strokeWidth="2.5" />
          <path
            d="M32 12L37.5 23.8L50.5 25.5L41 34.6L43.4 47.5L32 41.2L20.6 47.5L23 34.6L13.5 25.5L26.5 23.8L32 12Z"
            fill="#F59E0B"
            stroke="#B45309"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'rebana':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#B45309" />
          <circle cx="32" cy="32" r="18" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
          <circle cx="14" cy="20" r="3" fill="#FDE68A" />
          <circle cx="50" cy="20" r="3" fill="#FDE68A" />
          <circle cx="14" cy="44" r="3" fill="#FDE68A" />
          <circle cx="50" cy="44" r="3" fill="#FDE68A" />
          <path d="M24 32C24 27.6 27.6 24 32 24C36.4 24 40 27.6 40 32" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'peci':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 42L16 20C16 17.8 17.8 16 20 16H44C46.2 16 48 17.8 48 20L52 42H12Z"
            fill="#1E293B"
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M12 42H52V47C52 48.7 50.7 50 49 50H15C13.3 50 12 48.7 12 47V42Z" fill="#047857" />
          <path d="M24 28H40" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'tasbih':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="14" r="4" fill="#047857" />
          <circle cx="43" cy="18" r="4" fill="#059669" />
          <circle cx="49" cy="28" r="4" fill="#047857" />
          <circle cx="46" cy="39" r="4" fill="#059669" />
          <circle cx="37" cy="46" r="4" fill="#047857" />
          <circle cx="27" cy="46" r="4" fill="#059669" />
          <circle cx="18" cy="39" r="4" fill="#047857" />
          <circle cx="15" cy="28" r="4" fill="#059669" />
          <circle cx="21" cy="18" r="4" fill="#047857" />
          <path d="M32 46V57" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="54" r="3.5" fill="#F59E0B" />
        </svg>
      );
    case 'kitab':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="10" width="36" height="44" rx="4" fill="#047857" stroke="#064E3B" strokeWidth="2.5" />
          <path d="M20 10V54" stroke="#FDE68A" strokeWidth="2.5" />
          <rect x="25" y="19" width="18" height="14" rx="2" fill="#FEF3C7" />
          <path d="M29 24H39M29 28H36" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 8V14" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 20L32 14L42 20H22Z" fill="#D97706" />
          <rect x="20" y="20" width="24" height="26" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
          <circle cx="32" cy="33" r="6" fill="#F59E0B" />
          <path d="M20 46H44L40 52H24L20 46Z" fill="#047857" />
        </svg>
      );
    case 'scroll_title':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="14" width="36" height="36" rx="4" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.5" />
          <path d="M22 24H42M22 32H42M22 40H34" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="44" cy="44" r="9" fill="#047857" />
          <path d="M40 44L43 47L49 41" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'crown_medal':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="36" r="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <path d="M22 39L24 27L32 33L40 27L42 39H22Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
          <path d="M23 12L32 20L41 12" stroke="#047857" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'trophy':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 14H44V28C44 34.6 38.6 40 32 40C25.4 40 20 34.6 20 28V14Z"
            fill="#F59E0B"
            stroke="#B45309"
            strokeWidth="2.5"
          />
          <path d="M20 18H13C13 25 16 29 20 29" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M44 18H51C51 25 48 29 44 29" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 40V49" stroke="#B45309" strokeWidth="3" />
          <rect x="22" y="49" width="20" height="6" rx="2" fill="#047857" />
        </svg>
      );
  }
};
