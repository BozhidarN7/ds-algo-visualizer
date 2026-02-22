import DfsVisualizer from '@/components/DfsVisualizer';
import VisualizerHeader from '@/components/VisualizerHeader';
import exploreCatalog from '@/data/explore-catalog';

function getDfsEntry() {
  return exploreCatalog
    .flatMap((category) => category.entries)
    .find((entry) => entry.route === '/dfs');
}

export default function DfsPage() {
  const dfsEntry = getDfsEntry();

  return (
    <main className="bg-background text-foreground">
      <VisualizerHeader title="Depth-First Search" />
      <DfsVisualizer learnMore={dfsEntry?.learnMore} presets={dfsEntry?.presets} />
    </main>
  );
}
