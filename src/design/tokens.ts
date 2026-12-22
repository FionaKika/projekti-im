export const palettes = {
  dark: {
    canvas: '#120D1B', white: '#21182D', ink: '#F8F5FF', forest: '#B99AFF',
    leaf: '#C8AEFF', lime: '#332440', muted: '#B6AFC2', line: '#3B304B',
    soft: '#2A2037', lilac: '#332544', peach: '#392431', blue: '#211D35', danger: '#FF8998',
    night: '#191222', surfaceRaised: '#241A32', accent: '#8B5CF6', accentInk: '#FFFFFF',
    success: '#A7E8B7', successInk: '#10271A',
  },
  emerald: {
    canvas: '#F3F7F4', white: '#FFFFFF', ink: '#132A3E', forest: '#0E7456',
    leaf: '#299875', lime: '#D2F0E1', muted: '#687B87', line: '#DCE7E2',
    soft: '#EAF2ED', lilac: '#F0EEF9', peach: '#FAEFE7', blue: '#E8F1F5', danger: '#B84F50',
    night: '#E8F1EC', surfaceRaised: '#FFFFFF', accent: '#0E7456', accentInk: '#FFFFFF',
    success: '#D2F0E1', successInk: '#12583F',
  },
  lavender: {
    canvas: '#F5F4FA', white: '#FFFFFF', ink: '#1B2542', forest: '#5866C9',
    leaf: '#7884E3', lime: '#E1E3FC', muted: '#6E758F', line: '#E1E3EF',
    soft: '#EFEEF8', lilac: '#EEEAFB', peach: '#F8ECEB', blue: '#E9EFF9', danger: '#B94F67',
    night: '#EBEDF8', surfaceRaised: '#FFFFFF', accent: '#5866C9', accentInk: '#FFFFFF',
    success: '#D0F0E2', successInk: '#15583F',
  },
  burgundy: {
    canvas: '#F6F2F8', white: '#FFFFFF', ink: '#291C36', forest: '#7A2E57',
    leaf: '#76508F', lime: '#E9DDF2', muted: '#756C7E', line: '#E5DBEB',
    soft: '#EFE8F5', lilac: '#E7D9F2', peach: '#F4E3E8', blue: '#E6E8F6', danger: '#AE4D62',
    night: '#EEE6F4', surfaceRaised: '#FFFFFF', accent: '#7A2E57', accentInk: '#FFFFFF',
    success: '#D9F1E5', successInk: '#15583F',
  },
} as const;

export type ThemeName = keyof typeof palettes;
export type Palette = (typeof palettes)[ThemeName];
export const spacing = { page: 20 };
