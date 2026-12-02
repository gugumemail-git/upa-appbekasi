import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'id.upa.appbekasi',
  appName: 'UPA App Bekasi',
  webDir: 'www',
  server: {
    url: 'https://upa-appbekasi.vercel.app',
    cleartext: false,
    allowNavigation: ['upa-appfinance.vercel.app', '*.supabase.co'],
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#ffffff',
      showSpinner: false,
    },
    StatusBar: {
      backgroundColor: '#059669',
      style: 'LIGHT',
    },
  },
};

export default config;
