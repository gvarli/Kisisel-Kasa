import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Mağazada benzersiz olmalı ve yayından sonra değiştirilemez: `npx cap add` öncesinde kesinleştirin.
  appId: 'com.kisiselkasa.app',
  appName: 'Kişisel Kasa',
  webDir: 'dist',
  backgroundColor: '#173a47',
  loggingBehavior: 'none',
  android: { allowMixedContent: false, webContentsDebuggingEnabled: false },
  ios: { contentInset: 'always' },
  plugins: { CapacitorSQLite: { iosIsEncryption: true, androidIsEncryption: true } },
};

export default config;
