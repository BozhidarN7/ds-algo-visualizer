import { ExploreCatalog } from '@/components/ExploreCatalog';
import { HomePreview } from '@/components/HomePreview';
import { VisualizerHelpPanel } from '@/components/VisualizerHelpPanel';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <HomePreview />
      <VisualizerHelpPanel />
      <ExploreCatalog />
    </main>
  );
}
