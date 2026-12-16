'use client';

import { useEffect } from 'react';
import { captureAttribution, trackEvent, type AnalyticsEventName } from '@/lib/analytics';

interface PageViewTrackerProps {
  event: AnalyticsEventName;
  metadata?: Record<string, string | number | boolean | undefined>;
}

export default function PageViewTracker({ event, metadata }: PageViewTrackerProps) {
  useEffect(() => {
    captureAttribution();
    trackEvent(event, metadata);
  }, [event, metadata]);

  return null;
}
