import { useEffect, useRef, useState } from 'react';
import { FavoritesSection } from './components/FavoritesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeritageSection } from './components/HeritageSection';
import { HeroSection } from './components/HeroSection';
import { ModalType, Modals } from './components/Modals';
import { NewsSection } from './components/NewsSection';
import { ParticipationSection } from './components/ParticipationSection';
import { PodcastsSection } from './components/PodcastsSection';
import { RecentSongsSection } from './components/RecentSongsSection';
import { ScheduleSection } from './components/ScheduleSection';
import {
  CommunityMessage,
  FavoritesState,
  INITIAL_COMMUNITY_MESSAGES,
  RadioProgram,
  getCurrentProgram
} from './data/radioData';
import { useLiveRadio } from './hooks/useLiveRadio';

const STORAGE_KEYS = {
  messages: 'samana_radio_community_messages',
  theme: 'samana_radio_theme',
  favorites: 'samana_radio_favorites'
};

const EMPTY_FAVORITES: FavoritesState = {
  programs: [],
  podcasts: [],
  songs: []
};

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });
  const [currentProgram, setCurrentProgram] = useState(() => getCurrentProgram());
  const [scheduleDay, setScheduleDay] = useState<RadioProgram['dayGroup']>(
    () => getCurrentProgram().dayGroup
  );
  const [modal, setModal] = useState<ModalType>(null);
  const [isLiveHighlighted, setIsLiveHighlighted] = useState(false);
  const highlightTimerRef = useRef<number | null>(null);
  const radio = useLiveRadio();

  const [communityMessages, setCommunityMessages] = useState<CommunityMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.messages);
      return saved ? (JSON.parse(saved) as CommunityMessage[]) : INITIAL_COMMUNITY_MESSAGES;
    } catch {
      return INITIAL_COMMUNITY_MESSAGES;
    }
  });

  const [favorites, setFavorites] = useState<FavoritesState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.favorites);
      if (!saved) return EMPTY_FAVORITES;
      const parsed = JSON.parse(saved) as Partial<FavoritesState>;
      return {
        programs: Array.isArray(parsed.programs) ? parsed.programs : [],
        podcasts: Array.isArray(parsed.podcasts) ? parsed.podcasts : [],
        songs: Array.isArray(parsed.songs) ? parsed.songs : []
      };
    } catch {
      return EMPTY_FAVORITES;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentProgram(getCurrentProgram());
    }, 60_000);

    return () => {
      clearInterval(interval);
      if (highlightTimerRef.current !== null) {
        clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const toggleFavorite = (category: keyof FavoritesState, id: string) => {
    setFavorites((prev) => {
      const exists = prev[category].includes(id);
      return {
        ...prev,
        [category]: exists
          ? prev[category].filter((item) => item !== id)
          : [id, ...prev[category]]
      };
    });
  };

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const focusLivePlayer = () => {
    const el = document.getElementById('reproductor-en-vivo');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setIsLiveHighlighted(true);
    if (highlightTimerRef.current !== null) {
      clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setIsLiveHighlighted(false);
    }, 2200);
  };

  const handleListenLive = () => {
    focusLivePlayer();
    if (!radio.isPlaying && !radio.isBuffering) {
      radio.startPlay();
    }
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

  const handleSelectProgramFromSearch = (program: RadioProgram) => {
    setScheduleDay(program.dayGroup);
    document
      .getElementById('programacion')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToSection = (sectionId: string) => {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] dark:bg-[#061510] text-[#111D18] dark:text-[#EDF4F0] transition-colors duration-200">
      <Header
        isPlayingLive={radio.isPlaying}
        onToggleLive={radio.togglePlay}
        onSelectSong={() => scrollToSection('canciones-recientes')}
        onSelectPodcast={() => scrollToSection('podcasts')}
        onSelectProgram={handleSelectProgramFromSearch}
      />

      <main className="flex-1">
        <HeroSection
          currentProgram={currentProgram}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          isLiveHighlighted={isLiveHighlighted}
          radio={radio}
        />

        <NewsSection
          onSelectArticle={(article) => setModal({ kind: 'article', article })}
        />

        <ScheduleSection
          currentProgram={currentProgram}
          onFocusLivePlayer={handleListenLive}
          selectedDay={scheduleDay}
          onDayChange={setScheduleDay}
          favoriteProgramIds={favorites.programs}
          onToggleFavoriteProgram={(id) => toggleFavorite('programs', id)}
        />

        <RecentSongsSection
          favoriteSongIds={favorites.songs}
          onToggleFavoriteSong={(id) => toggleFavorite('songs', id)}
        />

        <HeritageSection onOpenRegionGuide={() => setModal({ kind: 'region' })} />

        <PodcastsSection
          favoritePodcastIds={favorites.podcasts}
          onToggleFavoritePodcast={(id) => toggleFavorite('podcasts', id)}
        />

        <FavoritesSection
          favorites={favorites}
          currentProgramId={currentProgram.id}
          onToggleFavoriteProgram={(id) => toggleFavorite('programs', id)}
          onToggleFavoritePodcast={(id) => toggleFavorite('podcasts', id)}
          onToggleFavoriteSong={(id) => toggleFavorite('songs', id)}
          onClearFavorites={() => setFavorites(EMPTY_FAVORITES)}
          onFocusLivePlayer={handleListenLive}
          onJumpToProgram={handleSelectProgramFromSearch}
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
        onListenLive={handleListenLive}
      />

      <Modals
        modal={modal}
        onClose={() => setModal(null)}
        onSubmitCommunityMessage={handleSubmitCommunityMessage}
      />
    </div>
  );
}
