import BstVisualizer from '@/components/BstVisualizer';
import VisualizerHeader from '@/components/VisualizerHeader';

export default function BstPage() {
  return (
    <main className="bg-background text-foreground">
      <VisualizerHeader title="Binary Search Tree" />
      <BstVisualizer />
    </main>
  );
}
