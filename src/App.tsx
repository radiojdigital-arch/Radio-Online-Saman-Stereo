import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeritageSection } from './components/HeritageSection';
import { HeroSection } from './components/HeroSection';
import { ModalType, Modals } from './components/Modals';
import { NewsSection } from './components/NewsSection';
import { ParticipationSection } from './components/ParticipationSection';
import { PlayerBar } from './components/PlayerBar';
import { PodcastsSection } from './components/PodcastsSection';
import { ScheduleSection } from './components/ScheduleSection';
import {
  CommunityMessage,
  INITIAL_COMMUNITY_MESSAGES,
  PodcastEpisode,
  getCurrentProgram
} from './data/radioData';
import { radioAudioEngine } from './utils/audioEngine';

const STORAGE_KEYS = {
  streamUrl: 'samana_radio_stream_url',
  showTitle: 'samana_radio_show_title',
  messages: 'samana_radio_community_messages'
};

export default function App() {
  const [currentProgram, setCurrentProgram] = useState(() => getCurrentProgram());
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePodcast, setActivePodcast] = useState<PodcastEpisode | null>(null);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [modal, setModal] = useState<ModalType>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [streamUrl, setStreamUrl] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.streamUrl) || '';
    } catch {
      return '';
    }
  });

  const [customShowTitle, setCustomShowTitle] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.showTitle) || '';
    } catch {
      return '';
    }
  });

  const [communityMessages, setCommunityMessages] = useState<CommunityMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.messages);
      return saved ? (JSON.parse(saved) as CommunityMessage[]) : INITIAL_COMMUNITY_MESSAGES;
    } catch {
      return INITIAL_COMMUNITY_MESSAGES;
    }
  });

  useEffect(() => {
    radioAudioEngine.setErrorHandler((msg) => {
      setStatusMessage(msg);
    });

    const interval = window.setInterval(() => {
      setCurrentProgram(getCurrentProgram());
    }, 60_000);

    return () => {
      clearInterval(interval);
      radioAudioEngine.stop();
    };
  }, []);

  const handleToggleLive = () => {
    setStatusMessage(null);
    if (isPlaying && !activePodcast) {
      radioAudioEngine.stop();
      setIsPlaying(false);
      return;
    }

    setActivePodcast(null);
    setIsPlaying(true);
    void radioAudioEngine.start(streamUrl || undefined, 220);
  };

  const handleTogglePodcast = (episode: PodcastEpisode) => {
    setStatusMessage(null);
    if (activePodcast?.id === episode.id && isPlaying) {
      radioAudioEngine.stop();
      setIsPlaying(false);
      return;
    }

    setActivePodcast(episode);
    setIsPlaying(true);
    void radioAudioEngine.start(undefined, episode.toneBaseHz);
  };

  const handlePlayerBarToggle = () => {
    if (isPlaying) {
      radioAudioEngine.stop();
      setIsPlaying(false);
      return;
    }

    if (activePodcast) {
      setIsPlaying(true);
      void radioAudioEngine.start(undefined, activePodcast.toneBaseHz);
    } else {
      setIsPlaying(true);
      void radioAudioEngine.start(streamUrl || undefined, 220);
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) {
      setIsMuted(false);
      radioAudioEngine.setMuted(false);
    }
    radioAudioEngine.setVolume(nextVol);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    radioAudioEngine.setMuted(nextMuted);
  };

  const handleSubmitCommunityMessage = (payload: {
    type: 'saludo' | 'cancion';
    name: string;
    location: string;
    content: string;
    artist?: string;
  }) => {
    const newMsg: CommunityMessage = {
      id: `msg-${Date.now()}`,
      ...payload,
      timestamp: 'Ahora'
    };
    const updated = [newMsg, ...communityMessages];
    setCommunityMessages(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(updated.slice(0, 12)));
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleSaveStreamConfig = (url: string, showTitle: string) => {
    setStreamUrl(url);
    setCustomShowTitle(showTitle);
    setStatusMessage(null);
    try {
      localStorage.setItem(STORAGE_KEYS.streamUrl, url);
      localStorage.setItem(STORAGE_KEYS.showTitle, showTitle);
    } catch {
      // Ignore storage quota issues
    }
    if (isPlaying && !activePodcast) {
      void radioAudioEngine.start(url || undefined, 220);
    }
  };

  const isPlayingLive = isPlaying && !activePodcast;
  const liveTitle = customShowTitle.trim() || currentProgram.title;
  const playerTitle = activePodcast ? activePodcast.title : 'La voz que nos une';
  const playerSubtitle = activePodcast
    ? `Podcast · ${activePodcast.host}`
    : isPlayingLive
      ? `Al aire · ${liveTitle}`
      : streamUrl
        ? 'Señal en vivo configurada'
        : `En cabina · ${liveTitle}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#111D18]">
      <Header isPlayingLive={isPlayingLive} onToggleLive={handleToggleLive} />

      <main className="flex-1">
        <HeroSection
          isPlayingLive={isPlayingLive}
          onToggleLive={handleToggleLive}
          currentProgram={currentProgram}
          customShowTitle={customShowTitle}
        />

        <NewsSection
          onSelectArticle={(article) => setModal({ kind: 'article', article })}
        />

        <ScheduleSection
          currentProgram={currentProgram}
          isPlayingLive={isPlayingLive}
          onToggleLive={handleToggleLive}
        />

        <HeritageSection onOpenRegionGuide={() => setModal({ kind: 'region' })} />

        <PodcastsSection
          activePodcastId={activePodcast?.id ?? null}
          isPlayingAudio={isPlaying}
          onTogglePodcast={handleTogglePodcast}
        />

        <ParticipationSection
          messages={communityMessages}
          onOpenGreetingModal={() =>
            setModal({ kind: 'participation', mode: 'saludo' })
          }
          onOpenSongRequestModal={() =>
            setModal({ kind: 'participation', mode: 'cancion' })
          }
        />
      </main>

      <Footer
        onOpenAdvertise={() => setModal({ kind: 'advertise' })}
        onOpenContact={() => setModal({ kind: 'contact' })}
        onOpenPrivacy={() => setModal({ kind: 'privacy' })}
        onOpenStreamConfig={() => setModal({ kind: 'streamConfig' })}
      />

      <PlayerBar
        isPlaying={isPlaying}
        onTogglePlay={handlePlayerBarToggle}
        title={playerTitle}
        subtitle={playerSubtitle}
        modeLabel={activePodcast ? 'Podcast' : 'Radio Online'}
        volume={volume}
        isMuted={isMuted}
        onVolumeChange={handleVolumeChange}
        onToggleMute={handleToggleMute}
        onOpenStreamConfig={() => setModal({ kind: 'streamConfig' })}
        statusMessage={statusMessage}
      />

      <Modals
        modal={modal}
        onClose={() => setModal(null)}
        onSubmitCommunityMessage={handleSubmitCommunityMessage}
        streamUrl={streamUrl}
        customShowTitle={customShowTitle}
        onSaveStreamConfig={handleSaveStreamConfig}
      />
    </div>
  );
}
