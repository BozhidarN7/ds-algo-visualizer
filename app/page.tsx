import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import ThemeToggle from '@/components/ThemeToggle';
import HomePreview from '@/components/HomePreview/HomePreview';

const featureItems = [
  {
    title: 'Graph Explorer',
    description:
      'Build weighted or unweighted graphs and watch traversals, shortest paths, and flows step-by-step.',
  },
  {
    title: 'Tree Builder',
    description:
      'Create binary and n-ary trees interactively with node-level editing and structural hints.',
  },
  {
    title: 'Algorithm Playback',
    description:
      'Control speed, pause, and rewind to understand every decision made by the algorithm.',
  },
  {
    title: 'Code-to-Visual',
    description:
      'Map pseudocode and complexity notes directly to animated states and data structure changes.',
  },
  {
    title: 'Dark & Light',
    description: 'Comfortable themes with high contrast and clarity for long study sessions.',
  },
  {
    title: 'Progress Insights',
    description: 'Track mastered topics and revisit visual lessons when you need a refresher.',
  },
];

const testimonials = [
  {
    quote:
      'The graph visualizer finally made Dijkstra feel intuitive. I could see every relaxation step.',
    name: 'Elena Petrov',
    role: 'CS Student',
  },
  {
    quote:
      'My students engage more when they can manipulate the tree instead of staring at code blocks.',
    name: 'Marco Silva',
    role: 'Instructor',
  },
  {
    quote: 'The playback controls are perfect for interview prep. I pause and explain each move.',
    name: 'Priya Rao',
    role: 'Software Engineer',
  },
];

const faqItems = [
  {
    value: 'faq-1',
    question: 'Is this free to use?',
    answer: 'Yes, core visualizations are free. Premium packs may arrive later for advanced paths.',
  },
  {
    value: 'faq-2',
    question: 'Which data structures are supported?',
    answer:
      'Graphs, trees, heaps, stacks, queues, and sorting algorithms are included in the initial roadmap.',
  },
  {
    value: 'faq-3',
    question: 'Can I follow along with my own code?',
    answer:
      'Yes. The platform will offer code-to-visual mapping so you can compare your logic with animations.',
  },
  {
    value: 'faq-4',
    question: 'Does it work on mobile?',
    answer:
      'Absolutely. The experience is fully responsive, with touch-friendly controls and layouts.',
  },
];

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <div className="relative overflow-hidden border-b border-border/60">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(148,163,184,0.24),transparent_55%)] dark:bg-[radial-gradient(circle_at_top,rgba(148,163,184,0.15),transparent_55%)]" />
        <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-foreground text-background">
              AV
            </span>
            AlgoViz
          </div>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <Link className="hover:text-foreground" href="#features">
              Features
            </Link>
            <Link className="hover:text-foreground" href="#preview">
              Preview
            </Link>
            <Link className="hover:text-foreground" href="#faq">
              FAQ
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button asChild>
              <Link href="/explore">Start Learning</Link>
            </Button>
          </div>
        </header>
        <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-10">
          <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col gap-6">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/70 bg-background/80 px-4 py-2 text-xs font-medium text-muted-foreground transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-background">
                Interactive visual learning for algorithms & data structures
              </div>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Data Structures & Algorithms, Visualized.
              </h1>
              <p className="text-lg text-muted-foreground sm:text-xl">
                Explore graphs, trees, and sorting step-by-step with interactive visuals, code
                mappings, and intuitive playback controls built for modern learners.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/explore">Start Learning</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#preview">Explore Demos</Link>
                </Button>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                <span>Realtime playback</span>
                <span>•</span>
                <span>Custom inputs</span>
                <span>•</span>
                <span>Dark mode ready</span>
              </div>
            </div>
            <Card className="relative overflow-hidden border-border/70 bg-background/80 p-6 shadow-xl transition duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_45%)] opacity-0 transition-opacity duration-500 ease-out hover:opacity-100" />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Graph Playground</span>
                <span className="rounded-full border border-border/60 px-2 py-0.5">Live</span>
              </div>
              <div className="mt-6 grid gap-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-16 rounded-2xl bg-muted/70 shadow-inner transition duration-300 ease-out hover:-translate-y-1" />
                  <div className="h-16 rounded-2xl bg-muted/70 shadow-inner transition duration-300 ease-out hover:-translate-y-1" />
                  <div className="h-16 rounded-2xl bg-muted/70 shadow-inner transition duration-300 ease-out hover:-translate-y-1" />
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-muted/50 px-4 py-3">
                  <span className="text-xs text-muted-foreground">Traversal Steps</span>
                  <span className="text-sm font-medium">12 / 34</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 rounded-2xl border border-border/60 bg-background p-3">
                    <div className="flex h-full items-end gap-2">
                      <div className="h-1/2 w-2 rounded-full bg-primary/60" />
                      <div className="h-2/3 w-2 rounded-full bg-primary/40" />
                      <div className="h-4/5 w-2 rounded-full bg-primary/70" />
                      <div className="h-1/3 w-2 rounded-full bg-primary/30" />
                    </div>
                  </div>
                  <div className="h-24 rounded-2xl border border-border/60 bg-background p-3">
                    <div className="flex h-full items-center justify-center">
                      <div className="h-12 w-12 rounded-full border border-dashed border-border/70" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          <section id="features" className="flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Features
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Built for clarity, speed, and curiosity.
              </h2>
              <p className="max-w-2xl text-muted-foreground">
                Every visualization is designed to reveal the why behind each algorithmic step, not
                just the final output.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {featureItems.map((item) => (
                <Card
                  key={item.title}
                  className="border-border/70 p-6 shadow-sm transition duration-300 ease-out hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex flex-col gap-3">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section
            id="preview"
            className="grid items-center gap-10 rounded-3xl border border-border/70 bg-muted/30 px-6 py-10 md:px-10 lg:grid-cols-[0.9fr_1.1fr]"
          >
            <div className="flex flex-col gap-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Interactive preview
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Learn by doing, not by guessing.
              </h2>
              <p className="text-muted-foreground">
                Switch between visualizers and see how each structure behaves under different
                operations and algorithms.
              </p>
              <Button variant="secondary" className="w-fit" asChild>
                <Link href="/explore">Try the Playground</Link>
              </Button>
            </div>
            <HomePreview />
          </section>

          <section className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.name} className="border-border/70 p-6">
                <div className="flex h-full flex-col gap-4">
                  <p className="text-sm text-muted-foreground">“{item.quote}”</p>
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </section>

          <section id="faq" className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                FAQ
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Questions, answered.
              </h2>
              <p className="text-muted-foreground">
                Everything you need to know about the visualizers and the learning experience.
              </p>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item) => (
                <AccordionItem key={item.value} value={item.value}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <section
            id="cta"
            className="flex flex-col items-center gap-6 rounded-3xl border border-border/70 bg-foreground px-6 py-12 text-background"
          >
            <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to visualize your next breakthrough?
            </h2>
            <p className="max-w-2xl text-center text-sm text-background/80 sm:text-base">
              Start exploring graphs, trees, and algorithms with interactive tools designed for
              clarity, speed, and confidence.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto" asChild>
                <Link href="/explore">Explore Live Demos</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <Link href="#features">View Features</Link>
              </Button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
