import React from "react";
import SpotifyWidget from "../../components/SpotifyWidget";

const MusicPage = () => (
  <div className="animate-[fadeIn_0.5s_ease-out] space-y-12">
    <div>
      <h2 className="text-[24px] font-semibold tracking-tight text-ink mb-2">
        Listening log
      </h2>
      <p className="text-[15px] text-ink-2">
        What I'm playing now, my top artists this month, and recent plays.
      </p>
    </div>

    <SpotifyWidget variant="full" />
  </div>
);

export default MusicPage;
