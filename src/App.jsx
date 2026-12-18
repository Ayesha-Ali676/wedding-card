import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  ToileBackdrop,
  AmbientLightingLayer,
  EnvelopeOpener,
  MusicToggle,
} from "./components";
import { InvitationCollage } from "./components/InvitationCollage";
import { useBackgroundMusic } from "./hooks/useBackgroundMusic";

function WeddingApp() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const { isPlaying, isUnavailable, startOnGesture, togglePlay } =
    useBackgroundMusic();

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden">
      {/* Base vintage burgundy toile backdrop */}
      <ToileBackdrop />

      {/* Floating mute/play music button */}
      <MusicToggle
        isPlaying={isPlaying}
        isUnavailable={isUnavailable}
        onToggle={togglePlay}
      />

      {/* Full-Screen Opening Burgundy Envelope */}
      {!isEnvelopeOpen && (
        <EnvelopeOpener
          onStartMusic={startOnGesture}
          onOpened={() => setIsEnvelopeOpen(true)}
        />
      )}

      {/* Post-Envelope Interactive 3-Card Collage Hub + Zoomable Event Cards */}
      {isEnvelopeOpen && (
        <>
          <AmbientLightingLayer showTopLights showPetals />
          <InvitationCollage onReplay={() => setIsEnvelopeOpen(false)} />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <WeddingApp />
    </MotionConfig>
  );
}
