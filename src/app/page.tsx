import { SkinClassifierPage } from '@/components/skin-classifier-page';
import { Header } from '@/components/header';
import { Disclaimer } from '@/components/disclaimer';
import { About } from '@/components/about';

export default function Home() {

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col gap-8">
            <div className="text-center space-y-2">
                <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">Skin Deep AI</h1>
                <p className="text-muted-foreground md:text-lg">Upload a skin lesion image for an AI-powered analysis.</p>
            </div>
            
            <SkinClassifierPage />

        </div>
      </main>
      <footer className="w-full max-w-6xl mx-auto px-4 py-8 space-y-8">
        <About />
        <Disclaimer />
      </footer>
    </div>
  );
}
