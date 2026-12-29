import { useCallback, useEffect, useState } from 'react';

interface FullscreenState {
  isFullscreen: boolean;
  isSupported: boolean;
  fallbackMessage: string | null;
  toggleFullscreen: () => Promise<void>;
  dismissFallback: () => void;
}

export function useFullscreen(): FullscreenState {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fallbackMessage, setFallbackMessage] = useState<string | null>(null);

  const isSupported =
    typeof document !== 'undefined' &&
    Boolean(
      document.fullscreenEnabled ||
        (document as Document & { webkitFullscreenEnabled?: boolean }).webkitFullscreenEnabled,
    );

  useEffect(() => {
    const handleChange = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      setIsFullscreen(Boolean(doc.fullscreenElement || doc.webkitFullscreenElement));
    };

    handleChange();
    document.addEventListener('fullscreenchange', handleChange);
    document.addEventListener('webkitfullscreenchange', handleChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleChange);
      document.removeEventListener('webkitfullscreenchange', handleChange);
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    setFallbackMessage(null);
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void>;
    };
    const root = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    };

    try {
      const active = doc.fullscreenElement || doc.webkitFullscreenElement;
      if (active) {
        if (doc.exitFullscreen) {
          await doc.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      } else {
        if (root.requestFullscreen) {
          await root.requestFullscreen();
        } else if (root.webkitRequestFullscreen) {
          await root.webkitRequestFullscreen();
        } else {
          setFallbackMessage(
            'Browser ini tidak mendukung mode layar penuh otomatis. Gunakan tombol F11 (desktop) atau perbesar halaman lewat menu browser.',
          );
        }
      }
    } catch {
      setFallbackMessage(
        'Mode layar penuh dibatasi oleh peramban atau tampilan bingkai saat ini. Buka langsung di tab penuh atau tekan F11.',
      );
    }
  }, []);

  const dismissFallback = useCallback(() => setFallbackMessage(null), []);

  return { isFullscreen, isSupported, fallbackMessage, toggleFullscreen, dismissFallback };
}
