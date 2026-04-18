// Bu dosya scaffolder tarafından üretilir — elle düzenleme.
export const designTokens = {
  "colors": {
    "primary": "#1B4D3E",
    "secondary": "#D4B877",
    "accent": "#2D7A63",
    "background": "#F7F5F0",
    "foreground": "#1A1F1C",
    "muted": "#6B6862",
    "border": "#DDD8CC"
  },
  "typography": {
    "headingFont": "Playfair Display",
    "bodyFont": "Inter",
    "headingWeight": 700,
    "bodyWeight": 400,
    "scale": "normal"
  },
  "layout": {
    "style": "corporate",
    "radius": "sm",
    "density": "normal",
    "containerWidth": "normal"
  },
  "mood": [
    "trustworthy",
    "refined",
    "serious",
    "timeless"
  ]
} as const;

export type DesignTokensShape = typeof designTokens;
