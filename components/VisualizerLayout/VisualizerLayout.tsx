"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Driver } from 'driver.js';
import 'driver.js/dist/driver.css';
import VisualizerHeader from '@/components/VisualizerHeader';
import {
  visualizerOnboardingSteps,
  visualizerOnboardingStorageKey,
} from '@/data/visualizer-onboarding';

type VisualizerLayoutProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export default function VisualizerLayout({ title, subtitle, children }: VisualizerLayoutProps) {
  const driverRef = useRef<Driver | null>(null);
  const [isOnboardingReady, setIsOnboardingReady] = useState(false);

  const shouldAutoStart = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(visualizerOnboardingStorageKey) !== 'completed';
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function setupDriver() {
      const mod = await import('driver.js');
      if (cancelled) return;

      const driver = mod.driver({
        showProgress: true,
        allowClose: true,
        overlayColor: 'rgba(15, 23, 42, 0.55)',
        steps: visualizerOnboardingSteps,
        onDestroyed: () => {
          window.localStorage.setItem(visualizerOnboardingStorageKey, 'completed');
        },
      });

      driverRef.current = driver;
      setIsOnboardingReady(true);

      if (shouldAutoStart) {
        driver.drive();
      }
    }

    setupDriver();

    return () => {
      cancelled = true;
      driverRef.current?.destroy();
      driverRef.current = null;
    };
  }, [shouldAutoStart]);

  const handleOpenOnboarding = () => {
    if (!isOnboardingReady || !driverRef.current) return;
    driverRef.current.drive();
  };

  return (
    <div className="flex min-h-screen flex-col">
      <VisualizerHeader title={title} subtitle={subtitle} onOpenOnboarding={handleOpenOnboarding} />
      <main className="flex-1">{children}</main>
    </div>
  );
}
