import { useState } from 'react';

type InstallEnvironment = 'ios-safari' | 'ios-inapp' | 'android' | 'standalone' | 'other';

interface StandaloneNavigator extends Navigator {
  standalone?: boolean;
}

function detectInstallEnvironment(): InstallEnvironment {
  if (typeof window === 'undefined') return 'other';

  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as StandaloneNavigator).standalone === true;

  if (isStandalone) {
    return 'standalone';
  }

  const ua = window.navigator.userAgent.toLowerCase();
  const isIOS = /iphone|ipad|ipod/.test(ua);

  if (isIOS) {
    const isInAppBrowser =
      /fbsv|fban|fbav|instagram|whatsapp|line|twitter|wv|safari-line/.test(ua);
    return isInAppBrowser ? 'ios-inapp' : 'ios-safari';
  }

  if (/android/.test(ua)) {
    return 'android';
  }

  return 'other';
}

export const useDetectInstall = () => {
  const [environment] = useState<InstallEnvironment>(detectInstallEnvironment);
  return { environment };
};
