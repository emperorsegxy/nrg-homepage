// Site-wide tweakable settings — mirrors the "Tweaks" exposed in the
// original Claude Design prototype (CTA color, phone visibility, etc).
// Adjust these directly to reskin the homepage without touching markup.
export const siteConfig = {
  ctaColor: '#E63329',
  showPhone: true,
  showSavingsChip: true,
  phone: '888.650.4750',
  phoneHref: 'tel:8886504750',
} as const

export type SiteConfig = typeof siteConfig
