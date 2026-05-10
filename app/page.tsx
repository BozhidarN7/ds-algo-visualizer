import HomePreview from '@/components/HomePreview';
import VisualizerLayout from '@/components/VisualizerLayout';

export default function Home() {
  return (
    <VisualizerLayout title="DS Algo Visualizer" subtitle="Explore algorithms interactively and learn step by step.">
      <div data-onboarding="algorithm-selector">
        <HomePreview />
      </div>
    </VisualizerLayout>
  );
}
