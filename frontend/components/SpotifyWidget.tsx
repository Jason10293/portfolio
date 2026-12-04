import React, { useEffect, useMemo, useState } from "react";
import { RecentTrack, Song, SpotifyArtistStat } from "../types";
import {
  fetchListeningHistory,
  fetchNowPlaying,
  fetchTopArtists,
} from "../services/spotify";
import { useRouter } from "../lib/router";

interface SpotifyWidgetProps {
  variant?: "full" | "compact" | "minimal";
}

const RANK_TONES = ["ochre", "clay", "plum", "dusk", "sea", "olive"];

const SpotifyWidget: React.FC<SpotifyWidgetProps> = ({ variant = "full" }) => {
  const { push } = useRouter();
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [progress, setProgress] = useState(0);
  const [isLive, setIsLive] = useState(false);
  const [nowPlayingError, setNowPlayingError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [artists, setArtists] = useState<SpotifyArtistStat[]>([]);
  const [artistsError, setArtistsError] = useState<string | null>(null);
  const [loadingNowPlaying, setLoadingNowPlaying] = useState(true);
  const [loadingArtists, setLoadingArtists] = useState(true);
  const [recentTracks, setRecentTracks] = useState<RecentTrack[]>([]);
  const [minutesListened, setMinutesListened] = useState<number | null>(null);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    let active = true;

    const loadNowPlaying = async () => {
      setLoadingNowPlaying(true);
      try {
        const data = await fetchNowPlaying();
        if (!active) return;

        if (data.playing && data.title) {
          const track: Song = {
            id: `live-${Date.now()}`,
            title: data.title,
            artist: data.artist ?? "Unknown Artist",
            album: data.album ?? "—",
            coverUrl: data.albumArt ?? "",
            durationMs: data.durationMs ?? 0,
            progressMs: data.progressMs ?? 0,
            isPlaying: true,
          };
          setCurrentSong(track);
          setProgress(track.progressMs);
          setIsLive(true);
          setNowPlayingError(null);
        } else {
          setCurrentSong(null);
          setProgress(0);
          setIsLive(false);
        }
      } catch (error) {
        if (!active) return;
        setCurrentSong(null);
        setProgress(0);
        setIsLive(false);
        setNowPlayingError("Unable to reach Spotify right now.");
      } finally {
        if (active) {
          setLoadingNowPlaying(false);
          setLastUpdated(new Date());
        }
      }
    };

    loadNowPlaying();
    const interval = setInterval(loadNowPlaying, 15000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    let active = true;

    const loadArtists = async () => {
      setLoadingArtists(true);
      try {
        const data = await fetchTopArtists();
        if (!active) return;
        setArtists(data.artists);
        setArtistsError(null);
      } catch (error) {
        if (!active) return;
        setArtists([]);
        setArtistsError("Unable to load monthly artists.");
      } finally {
        if (active) setLoadingArtists(false);
      }
    };

    loadArtists();
    const interval = setInterval(loadArtists, 120000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    let active = true;

    const loadHistory = async () => {
      setLoadingHistory(true);
      try {
        const data = await fetchListeningHistory();
        if (!active) return;
        setRecentTracks(data.tracks);
        setMinutesListened(data.minutesThisMonth);
        setHistoryError(null);
      } catch (error) {
        if (!active) return;
        setRecentTracks([]);
        setMinutesListened(null);
        setHistoryError("Unable to load listening history.");
      } finally {
        if (active) setLoadingHistory(false);
      }
    };

    loadHistory();
    const interval = setInterval(loadHistory, 180000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!currentSong || !currentSong.isPlaying) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (!currentSong.durationMs) return prev + 1000;
        const next = prev + 1000;
        return Math.min(next, currentSong.durationMs);
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentSong]);

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };
  const formatPlayedAt = (value?: string) => {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const headingColor = "text-ink-3";
  const textColor = "text-ink";
  const subTextColor = "text-ink-2";
  const accentColor = "bg-[rgb(var(--sea))]";
  const barBg = "bg-[rgb(var(--sea)/0.14)]";
  const statusColor = isLive
    ? "text-[rgb(var(--sea))]"
    : "text-ink-3";
  const progressPercent =
    currentSong && currentSong.durationMs > 0
      ? Math.min(100, (progress / currentSong.durationMs) * 100)
      : 0;
  const formattedArtistGenres = (artist: SpotifyArtistStat) =>
    artist.genres.slice(0, 2).join(", ") || "—";

  const nowPlayingTitle = useMemo(() => {
    if (loadingNowPlaying) return "Loading track…";
    if (!currentSong) return "Nothing playing right now.";
    return currentSong.title;
  }, [loadingNowPlaying, currentSong]);

  // Minimal variant: the header pill. Shows the live track with its album art,
  // or the last played track when nothing is on.
  if (variant === "minimal") {
    const lastPlayed = recentTracks[0];
    const track = currentSong ?? lastPlayed ?? null;
    const cover = currentSong?.coverUrl || lastPlayed?.coverUrl;
    const label = track
      ? `${currentSong ? "Now playing" : "Last played"} ${track.title} by ${track.artist}`
      : undefined;
    return (
      <a
        href="/music"
        onClick={(e) => {
          e.preventDefault();
          push("/music");
        }}
        aria-label={label}
        className="group inline-flex max-w-full items-center gap-3 min-h-11 p-1.5 pr-4 rounded-2xl bg-surface border border-line text-[14px] hover:border-[rgb(var(--sea)/0.5)] transition-colors"
      >
        <span className="relative shrink-0 w-10 h-10 rounded-xl overflow-hidden bg-[rgb(var(--sea)/0.14)] text-[rgb(var(--sea))] inline-flex items-center justify-center">
          {track && cover ? (
            <img src={cover} alt="" className="w-full h-full object-cover" />
          ) : (
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18V5l11-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="17" cy="16" r="3" />
            </svg>
          )}
        </span>
        {track ? (
          <span className="min-w-0 flex flex-col leading-tight">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-[rgb(var(--sea))]">
              {currentSong ? (
                <span className="flex items-end gap-[2px] h-2.5" aria-hidden="true">
                  {[0, 150, 300].map((delay) => (
                    <span
                      key={delay}
                      className="w-[2px] h-full rounded-full bg-[rgb(var(--sea))] origin-bottom animate-[eq_0.9s_ease-in-out_infinite]"
                      style={{ animationDelay: `${delay}ms` }}
                    />
                  ))}
                </span>
              ) : null}
              {currentSong ? "Now playing" : "Last played"}
            </span>
            <span className="truncate mt-0.5">
              <span className="text-ink">{track.title}</span>
              <span className="text-ink-3"> · </span>
              <span className="text-ink-2">{track.artist}</span>
            </span>
          </span>
        ) : (
          <span className="text-ink-2">
            {loadingNowPlaying || loadingHistory ? "Checking Spotify…" : "Not listening right now"}
          </span>
        )}
      </a>
    );
  }

  // Full & Compact Variants
  return (
    <div className="flex flex-col gap-16 w-full">
      {/* Now Playing Section */}
      <div className="group">
        <h3
          className={`text-[13px] font-medium ${headingColor} mb-8 border-b border-line pb-2`}
        >
          Now playing
        </h3>

        <div className="flex flex-col md:flex-row md:items-end gap-6 mb-6">
          <span className="shrink-0 w-24 h-24 rounded-2xl overflow-hidden bg-[rgb(var(--sea)/0.14)] text-[rgb(var(--sea))] inline-flex items-center justify-center">
            {currentSong?.coverUrl ? (
              <img src={currentSong.coverUrl} alt="" className="w-full h-full object-cover" />
            ) : (
              <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18V5l11-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="17" cy="16" r="3" />
              </svg>
            )}
          </span>
          <div className="flex-1 space-y-2">
            <div
              className={`text-2xl md:text-3xl font-semibold tracking-tight ${textColor} leading-tight`}
            >
              {nowPlayingTitle}
            </div>
            <div className={`text-lg md:text-xl ${subTextColor}`}>
              {currentSong ? (
                <>
                  {currentSong.artist}{" "}
                  <span className="text-ink-3 mx-2">
                    —
                  </span>{" "}
                  {currentSong.album}
                </>
              ) : (
                "Check back soon."
              )}
            </div>
          </div>

          <div
            className={`text-[13px] font-medium ${statusColor} flex flex-col items-end gap-1`}
          >
            <span className={isLive ? "animate-pulse" : ""}>
              {isLive ? "● Live" : "● Offline"}
            </span>
            {lastUpdated && (
              <span className="text-[12px] font-normal text-ink-3">
                Updated{" "}
                {lastUpdated.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className={`w-full h-1.5 ${barBg} mt-4 relative overflow-hidden rounded-full`}
        >
          <div
            className={`h-full ${accentColor} absolute top-0 left-0 transition-all duration-1000 ease-linear`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div
          className={`flex justify-between text-[12px] tabular-nums mt-3 ${subTextColor} font-medium`}
        >
          <span>{currentSong ? formatTime(progress) : "--:--"}</span>
          <span>
            {currentSong && currentSong.durationMs
              ? formatTime(currentSong.durationMs)
              : "--:--"}
          </span>
        </div>

        {nowPlayingError && (
          <p className="text-xs text-rose-700 dark:text-rose-400 mt-3">{nowPlayingError}</p>
        )}
      </div>

      {/* Stats Section - Only shown in full variant */}
      {variant === "full" && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-12">
          <div>
            <h3
              className={`text-[13px] font-medium ${headingColor} mb-6 border-b border-line pb-2`}
            >
              Top artists this month
            </h3>
            {loadingArtists ? (
              <p className="text-[13px] text-ink-3">Fetching artists…</p>
            ) : artists.length ? (
              <div className="grid grid-cols-1 gap-0.5">
                {artists.map((artist) => (
                  <div
                    key={artist.id}
                    className="flex items-center justify-between py-3 px-3 -mx-3 hover:bg-surface transition-colors rounded-xl"
                  >
                    <div className="flex items-center gap-4" style={{ "--tone": `var(--${RANK_TONES[(artist.rank - 1) % RANK_TONES.length]})` } as React.CSSProperties}>
                      <span className="text-[13px] font-semibold w-6 tabular-nums text-[rgb(var(--tone))]">
                        {String(artist.rank).padStart(2, "0")}
                      </span>
                      <span className="shrink-0 w-11 h-11 rounded-full overflow-hidden bg-[rgb(var(--tone)/0.14)] ring-2 ring-[rgb(var(--tone)/0.35)]">
                        {artist.image && (
                          <img src={artist.image} alt="" className="w-full h-full object-cover" />
                        )}
                      </span>
                      <div>
                        <p
                          className={`text-sm md:text-base ${textColor} font-medium`}
                        >
                          {artist.name}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-ink-3">
                      {artist.followers.toLocaleString()} followers
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[13px] text-ink-3">
                No listening data for this period.
              </p>
            )}
            {artistsError && (
              <p className="text-xs text-rose-700 dark:text-rose-400 mt-3">{artistsError}</p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-6 border-b border-line pb-2">
              <h3
                className={`text-[13px] font-medium ${headingColor}`}
              >
                Recent plays
              </h3>
              <span className="text-[13px] text-ink-2">
                {minutesListened !== null
                  ? `${minutesListened.toLocaleString()} min this month`
                  : loadingHistory
                  ? "Calculating…"
                  : "No minutes tracked"}
              </span>
            </div>
            {loadingHistory ? (
              <p className="text-[13px] text-ink-3">Fetching tracks…</p>
            ) : recentTracks.length ? (
              <div className="flex flex-col gap-1">
                {recentTracks.map((track) => (
                  <div
                    key={track.id}
                    className="flex items-center gap-4 py-3 px-3 -mx-3 hover:bg-surface transition-colors rounded-xl"
                  >
                    <span className="shrink-0 w-11 h-11 rounded-lg overflow-hidden bg-line">
                      {track.coverUrl && (
                        <img src={track.coverUrl} alt="" className="w-full h-full object-cover" />
                      )}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm md:text-base ${textColor} font-medium truncate`}
                      >
                        {track.title}
                      </p>
                      <p className="text-[12px] text-ink-2 truncate">
                        {track.artist} · {track.album}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[12px] text-ink-3 tabular-nums">
                        {formatPlayedAt(track.playedAt)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[13px] text-ink-3">
                No recent plays captured.
              </p>
            )}
            {historyError && (
              <p className="text-xs text-rose-700 dark:text-rose-400 mt-3">{historyError}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SpotifyWidget;
