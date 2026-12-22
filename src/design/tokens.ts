export const palettes = {
  dark: {
    canvas: '#0B1422', white: '#121F32', ink: '#F4F6FA', forest: '#FF704B',
    leaf: '#91DDAE', lime: '#A7E8B7', muted: '#9EACBE', line: '#28394E',
    soft: '#1A2A3F', lilac: '#27263F', peach: '#3E2B2B', blue: '#1C3044', danger: '#FF7D73',
    night: '#101D30', surfaceRaised: '#172941', accent: '#FF704B', accentInk: '#101B2B',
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
