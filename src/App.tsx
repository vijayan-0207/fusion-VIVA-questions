import { useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { FeatureDetailDrawer } from './components/FeatureDetailDrawer';
import { FeatureExplorerView } from './components/FeatureExplorerView';
import { FlashcardsView } from './components/FlashcardsView';
import { Footer } from './components/Footer';
import { InteractiveCadLab, LabPreset } from './components/InteractiveCadLab';
import { MouseControlsView } from './components/MouseControlsView';
import { QuizView } from './components/QuizView';
import { ShortcutsView } from './components/ShortcutsView';
import { AppView, TopNav } from './components/TopNav';
import { VivaRecallHome } from './components/VivaRecallHome';
import { FusionFeature, WorkspaceId } from './data';

const MASTERED_KEY = 'fusionviva_mastered_ids';
const BOOKMARKS_KEY = 'fusionviva_bookmarked_ids';

function loadSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('guide');
  const [initialWorkspace, setInitialWorkspace] = useState<WorkspaceId | 'all'>('all');
  const [labPreset, setLabPreset] = useState<LabPreset>('extrude');
  const [activeFeature, setActiveFeature] = useState<FusionFeature | null>(null);

  const [masteredIds, setMasteredIds] = useState<Set<string>>(() =>
    loadSet(MASTERED_KEY)
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(() =>
    loadSet(BOOKMARKS_KEY)
  );

  useEffect(() => {
    try {
      localStorage.setItem(MASTERED_KEY, JSON.stringify(Array.from(masteredIds)));
    } catch {
      // ignore storage errors
    }
  }, [masteredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        BOOKMARKS_KEY,
        JSON.stringify(Array.from(bookmarkedIds))
      );
    } catch {
      // ignore storage errors
    }
  }, [bookmarkedIds]);

  const toggleMastered = useCallback((id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleNavigate = useCallback((view: AppView) => {
    if (view === 'features') {
      setInitialWorkspace('all');
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLab = useCallback((preset: LabPreset) => {
    setActiveFeature(null);
    setLabPreset(preset);
    setActiveView('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0F172A]">
      <TopNav activeView={activeView} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeView === 'guide' && (
          <VivaRecallHome onNavigate={handleNavigate} />
        )}

        {activeView === 'mouse' && <MouseControlsView />}

        {activeView === 'features' && (
          <FeatureExplorerView
            key={initialWorkspace}
            initialWorkspace={initialWorkspace}
            masteredIds={masteredIds}
            bookmarkedIds={bookmarkedIds}
            onOpenFeature={setActiveFeature}
          />
        )}

        {activeView === 'lab' && (
          <div className="max-w-[1280px] mx-auto px-6 py-10">
            <InteractiveCadLab initialPreset={labPreset} />
          </div>
        )}

        {activeView === 'flashcards' && <FlashcardsView />}

        {activeView === 'shortcuts' && <ShortcutsView />}

        {activeView === 'quiz' && <QuizView />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <FeatureDetailDrawer
        feature={activeFeature}
        isBookmarked={activeFeature ? bookmarkedIds.has(activeFeature.id) : false}
        isMastered={activeFeature ? masteredIds.has(activeFeature.id) : false}
        onClose={() => setActiveFeature(null)}
        onToggleBookmark={toggleBookmark}
        onToggleMastered={toggleMastered}
        onOpenLab={handleOpenLab}
      />
      
      <Analytics />
    </div>
  );
}
