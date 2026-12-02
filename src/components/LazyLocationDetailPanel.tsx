"use client";

import dynamic from "next/dynamic";

// Kept out of the first-load graph. Callers render this only after a point
// is selected, so the panel's charts and calculators are a separate chunk.
const LocationDetailPanel = dynamic(() => import("@/components/LocationDetailPanel"), { ssr: false });

export default LocationDetailPanel;
