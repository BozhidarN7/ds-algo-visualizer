import MergeSortVisualizer from '@/components/MergeSortVisualizer';
import VisualizerHeader from '@/components/VisualizerHeader';
import exploreCatalog from '@/data/explore-catalog';

export default function MergeSortPage() {
  const sortingCategory = exploreCatalog.find((cat) => cat.title === 'Sorting');
  const mergeSortEntry = sortingCategory?.entries.find((entry) => entry.title === 'Merge Sort');

  return (
    <>
      <VisualizerHeader title="Merge Sort" />
      <MergeSortVisualizer
        learnMore={mergeSortEntry?.learnMore}
        presets={mergeSortEntry?.presets}
      />
    </>
  );
}
