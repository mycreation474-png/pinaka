import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-sky-800 bg-sky-50 border border-sky-200 hover:bg-sky-100 rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
      >
        <Download className="w-4 h-4" aria-hidden="true" />
        <span>Install App</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
      >
        <Smartphone className="w-4 h-4" aria-hidden="true" />
        <span>{isIOS ? 'Install on iOS' : 'Android & APK Guide'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <h3
                id="install-guide-title"
                className="font-display text-xl font-bold text-slate-900"
              >
                {isIOS ? 'Install on iPhone or iPad' : 'Install on Android / Get APK'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2 text-sm text-slate-700 list-decimal list-inside leading-relaxed">
                <li>Tap the <strong>Share</strong> button in Safari’s toolbar.</li>
                <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                <li>Tap <strong>Add</strong> to launch PINAKA STUDIO full-screen.</li>
              </ol>
            ) : (
              <div className="mt-4 space-y-4 text-sm text-slate-700 leading-relaxed">
                <div>
                  <h4 className="font-display font-bold text-slate-900">
                    Option 1: Direct Install on Android (Fastest)
                  </h4>
                  <p className="mt-1">
                    Open this app’s shared URL in Chrome on your Android phone or
                    tablet, open the browser menu (⋮), and tap{' '}
                    <strong>Install app</strong> (or <strong>Add to Home screen</strong>).
                    It installs like a native app and works offline.
                  </p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900">
                    Option 2: Export an Android .APK File
                  </h4>
                  <p className="mt-1">
                    This app includes a verified Web App Manifest and offline
                    service worker. Paste the shared URL into{' '}
                    <strong>pwabuilder.com</strong> and choose{' '}
                    <strong>Package for Stores → Android → Download APK</strong>{' '}
                    to generate a signed installable <code>.apk</code> file.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
