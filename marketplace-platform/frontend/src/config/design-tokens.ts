/**
 * Design Tokens for LGS Internal Marketplace
 * Fameswap & SocialTradia Inspired High-Performance, Business-Like, Trust-Focused Light Theme
 */

export const DESIGN_TOKENS = {
  colors: {
    background: {
      canvas: 'bg-slate-50',          // #F8FAFC
      surface: 'bg-white',           // #FFFFFF
      surfaceMuted: 'bg-slate-100', // #F1F5F9
      surfaceWarm: 'bg-amber-50/25', // Soft background highlighting
    },
    text: {
      primary: 'text-slate-900',     // #0F172A (highly readable)
      secondary: 'text-slate-600',   // #475569 (accessible reading)
      muted: 'text-slate-400',       // #94A3B8 (subtle, placeholder-like)
      contrast: 'text-white',        // #FFFFFF (on solids)
    },
    border: {
      light: 'border-slate-100',     // Extra soft division
      medium: 'border-slate-200',    // Standard crisp border (#E2E8F0)
      active: 'border-slate-300',    // Highlighted outline
      focus: 'border-blue-500',      // Focused elements
    },
    brand: {
      primary: 'bg-blue-600',        // Base Fameswap blue tone (#2563EB)
      primaryHover: 'bg-blue-700',
      primaryText: 'text-blue-600',
      primaryBorder: 'border-blue-200',
      
      tint: 'bg-teal-700',           // Stable teal trust accent alternative
      tintHover: 'bg-teal-800',
      tintText: 'text-teal-700',
    },
    status: {
      trust: {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-200',
        icon: 'text-emerald-500',
      },
      warning: {
        bg: 'bg-amber-50',
        text: 'text-amber-700',
        border: 'border-amber-200',
        icon: 'text-amber-500',
      },
      danger: {
        bg: 'bg-rose-50',
        text: 'text-rose-700',
        border: 'border-rose-200',
        icon: 'text-rose-500',
      },
      info: {
        bg: 'bg-blue-50',
        text: 'text-blue-700',
        border: 'border-blue-200',
        icon: 'text-blue-500',
      },
      featured: {
        bg: 'bg-indigo-50',
        text: 'text-indigo-700',
        border: 'border-indigo-200',
        icon: 'text-indigo-500',
      },
    },
    platforms: {
      instagram: {
        bg: 'bg-pink-50',
        text: 'text-pink-700',
        border: 'border-pink-200',
      },
      youtube: {
        bg: 'bg-rose-50',
        text: 'text-rose-700',
        border: 'border-rose-200',
      },
      tiktok: {
        bg: 'bg-slate-900',
        text: 'text-white',
        border: 'border-slate-800',
      },
      telegram: {
        bg: 'bg-sky-50',
        text: 'text-sky-700',
        border: 'border-sky-200',
      },
      twitter: {
        bg: 'bg-slate-100',
        text: 'text-slate-800',
        border: 'border-slate-200',
      },
      digital: {
        bg: 'bg-violet-50',
        text: 'text-violet-700',
        border: 'border-violet-200',
      }
    }
  },
  
  typography: {
    fontFamily: {
      sans: 'font-sans', // Inter for supreme UI clarity
      mono: 'font-mono', // JetBrains Mono for metrics and timestamps
    },
    sizes: {
      display: 'text-3xl md:text-4xl font-bold tracking-tight',
      h1: 'text-2xl md:text-3xl font-bold tracking-tight',
      h2: 'text-xl md:text-2xl font-semibold tracking-tight',
      h3: 'text-lg font-semibold tracking-tight',
      subtitle: 'text-base font-medium text-slate-500',
      body: 'text-sm font-normal text-slate-600',
      small: 'text-xs font-normal text-slate-500',
      caption: 'text-xs text-slate-400 font-mono tracking-wider',
      label: 'text-xs font-semibold uppercase tracking-wider text-slate-500',
      metric: 'text-2xl md:text-3xl font-bold font-mono text-slate-900',
    }
  },

  spacing: {
    container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8',
    cardPadding: 'p-5 sm:p-6',
    gap: {
      xs: 'space-y-1',
      sm: 'space-y-3',
      md: 'space-y-5',
      lg: 'space-y-8',
    }
  },

  effects: {
    shadow: 'shadow-xs border border-slate-200/80',
    shadowMedium: 'shadow-sm border border-slate-200',
    shadowHover: 'hover:shadow-md transition-shadow duration-200 border border-slate-300/80',
    rounded: 'rounded-xl', // Balanced modern card corner radius
    roundedSm: 'rounded-lg', // Buttons, badges, and smaller controls
    roundedLg: 'rounded-2xl', // Outer modal frame, alert banners
    transition: 'transition-all duration-150 ease-in-out',
  }
};
