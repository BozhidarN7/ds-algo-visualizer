import BfsVisualizer from '@/components/BfsVisualizer';
import VisualizerHeader from '@/components/VisualizerHeader';
import exploreCatalog from '@/data/explore-catalog';

function getBfsEntry() {
  return exploreCatalog
    .flatMap((category) => category.entries)
    .find((entry) => entry.route === '/bfs');
}

export default function BfsPage() {
  const bfsEntry = getBfsEntry();

  return (
    <main className="bg-background text-foreground">
      <VisualizerHeader title="Breadth-First Search" />
      <BfsVisualizer learnMore={bfsEntry?.learnMore} presets={bfsEntry?.presets} />
    </main>
  );
}
