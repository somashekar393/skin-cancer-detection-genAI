import { summarizeNeuralNetworkArchitectures } from "@/ai/flows/summarize-architectures";
import { Suspense } from "react";
import { ExplanationAccordion } from "./explanation-accordion";
import { Skeleton } from "./ui/skeleton";

async function AboutContent() {
    const { summary } = await summarizeNeuralNetworkArchitectures({
        architecture1: 'Unet',
        architecture2: 'Singlenet',
    });
    return <ExplanationAccordion summary={summary} />;
}

function AboutSkeleton() {
    return (
        <div className="w-full space-y-2">
            <Skeleton className="h-10 w-full" />
        </div>
    )
}

export function About() {
  return (
    <Suspense fallback={<AboutSkeleton />}>
      <AboutContent />
    </Suspense>
  );
}
