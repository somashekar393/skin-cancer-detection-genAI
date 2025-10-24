import { summarizeNeuralNetworkArchitectures } from '@/ai/flows/summarize-architectures';
import { SkinClassifierPage } from '@/components/skin-classifier-page';
import { Header } from '@/components/header';
import { Disclaimer } from '@/components/disclaimer';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {

  const architectureSummaryPromise = summarizeNeuralNetworkArchitectures({
    architecture1: 'Unet',
    architecture2: 'Singlenet',
  });

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col gap-8">
            <div className="text-center space-y-2">
                <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">Skin Deep AI</h1>
                <p className="text-muted-foreground md:text-lg">Upload a skin lesion image for an AI-powered analysis.</p>
            </div>
            
            <Suspense fallback={<SkinClassifierPageSkeleton />}>
                <SkinClassifierPageWrapper summaryPromise={architectureSummaryPromise} />
            </Suspense>

        </div>
      </main>
      <footer className="w-full max-w-6xl mx-auto px-4 py-8">
        <Disclaimer />
      </footer>
    </div>
  );
}

async function SkinClassifierPageWrapper({ summaryPromise }: { summaryPromise: Promise<{summary: string}> }) {
    const { summary } = await summaryPromise;
    return <SkinClassifierPage architectureSummary={summary} />;
}

function SkinClassifierPageSkeleton() {
    return (
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            <div className="space-y-6">
                <Skeleton className="w-full h-64 rounded-lg" />
                <Skeleton className="w-full h-10 rounded-md" />
            </div>
            <div className="space-y-6">
                <Skeleton className="w-full h-24 rounded-lg" />
                <Skeleton className="w-full h-40 rounded-lg" />
            </div>
        </div>
    )
}
