export interface ColorPalette {
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    accent: string;
    headerBackground: string;
    headerText: string;
  };
}

export const PRESET_PALETTES: ColorPalette[] = [
  {
    name: 'Sicak',
    description: 'Kirmizi ve turuncu tonlari',
    colors: {
      primary: '#E63946',
      secondary: '#457B9D',
      background: '#FFFFFF',
      surface: '#F8F9FA',
      text: '#1D3557',
      textSecondary: '#6C757D',
      accent: '#F4A261',
      headerBackground: '#1D3557',
      headerText: '#FFFFFF',
    },
  },
  {
    name: 'Soguk',
    description: 'Mavi ve yesil tonlari',
    colors: {
      primary: '#2196F3',
      secondary: '#00BCD4',
      background: '#FFFFFF',
      surface: '#F0F7FF',
      text: '#1A237E',
      textSecondary: '#546E7A',
      accent: '#FF9800',
      headerBackground: '#0D47A1',
      headerText: '#FFFFFF',
    },
  },
  {
    name: 'Karanlik',
    description: 'Koyu ve luks gorunum',
    colors: {
      primary: '#FFB300',
      secondary: '#FF6F00',
      background: '#121212',
      surface: '#1E1E1E',
      text: '#FFFFFF',
      textSecondary: '#9E9E9E',
      accent: '#FF5722',
      headerBackground: '#000000',
      headerText: '#FFB300',
    },
  },
  {
    name: 'Pastel',
    description: 'Yumusak pastel tonlar',
    colors: {
      primary: '#E91E63',
      secondary: '#9C27B0',
      background: '#FFF8F0',
      surface: '#FFF0E6',
      text: '#3E2723',
      textSecondary: '#795548',
      accent: '#FF9800',
      headerBackground: '#880E4F',
      headerText: '#FFFFFF',
    },
  },
  {
    name: 'Doga',
    description: 'Yesil ve toprak tonlari',
    colors: {
      primary: '#4CAF50',
      secondary: '#8BC34A',
      background: '#FAFAF5',
      surface: '#F1F8E9',
      text: '#1B5E20',
      textSecondary: '#558B2F',
      accent: '#FF8F00',
      headerBackground: '#2E7D32',
      headerText: '#FFFFFF',
    },
  },
];
