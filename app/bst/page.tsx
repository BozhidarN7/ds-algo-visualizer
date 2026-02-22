import BstVisualizer from '@/components/BstVisualizer';
import VisualizerHeader from '@/components/VisualizerHeader';
import exploreCatalog from '@/data/explore-catalog';

function getBstEntry() {
  return exploreCatalog
    .flatMap((category) => category.entries)
    .find((entry) => entry.route === '/bst');
}

export default function BstPage() {
  const bstEntry = getBstEntry();

  return (
    <main className="bg-background text-foreground">
      <VisualizerHeader title="Binary Search Tree" />
      <BstVisualizer learnMore={bstEntry?.learnMore} presets={bstEntry?.presets} />
    </main>
  );
}
