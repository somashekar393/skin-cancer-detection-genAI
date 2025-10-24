"use client";

import React, { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import { explainPrediction } from '@/ai/flows/explain-prediction';

import { ImageUploader } from '@/components/image-uploader';
import { PredictionResult } from '@/components/prediction-result';
import { ExplanationAccordion } from '@/components/explanation-accordion';
import { Skeleton } from '@/components/ui/skeleton';

type Prediction = {
  cancerType: string;
  confidence: number;
  explanation: string;
};

type SkinClassifierPageProps = {
  architectureSummary: string;
};

const CANCER_TYPES = ['Melanoma', 'Basal Cell Carcinoma', 'Squamous Cell Carcinoma', 'Benign Nevus', 'Actinic Keratosis'];

export function SkinClassifierPage({ architectureSummary }: SkinClassifierPageProps) {
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setPrediction(null);
    }
  };

  const handleReset = () => {
    setPrediction(null);
    setIsLoading(false);
    setImagePreview(null);
    setImageFile(null);
  };

  const handleClassify = async () => {
    if (!imageFile) return;

    setIsLoading(true);
    setPrediction(null);

    // Simulate model processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      // Mocked classification result
      const cancerType = CANCER_TYPES[Math.floor(Math.random() * CANCER_TYPES.length)];
      const confidence = Math.random() * (0.98 - 0.65) + 0.65; // 65% to 98%

      // Fetch explanation from Genkit flow
      const { explanation } = await explainPrediction({ cancerType, confidence });

      setPrediction({ cancerType, confidence, explanation });

    } catch (error) {
      console.error("Error getting AI explanation:", error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Could not get an explanation from the AI. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
      <div className="space-y-4">
        <ImageUploader
          onFileChange={handleFileChange}
          onClassify={handleClassify}
          onReset={handleReset}
          imagePreview={imagePreview}
          isLoading={isLoading}
          hasResult={!!prediction}
        />
      </div>
      <div className="space-y-6">
        {isLoading && <PredictionSkeleton />}
        {prediction && <PredictionResult data={prediction} />}
        {!isLoading && !prediction && (
            <div className="p-8 text-center border-2 border-dashed rounded-lg text-muted-foreground">
                <p>Your analysis results will appear here.</p>
            </div>
        )}
        <ExplanationAccordion summary={architectureSummary} />
      </div>
    </div>
  );
}

const PredictionSkeleton = () => (
    <div className="space-y-6 animate-pulse">
        <div className="space-y-2">
            <Skeleton className="h-8 w-3/4 rounded-md" />
            <Skeleton className="h-5 w-1/2 rounded-md" />
        </div>
         <div className="space-y-2">
            <div className="flex justify-between">
                <Skeleton className="h-5 w-1/4 rounded-md" />
                <Skeleton className="h-8 w-1/6 rounded-md" />
            </div>
            <Skeleton className="h-3 w-full rounded-full" />
        </div>
        <div className="space-y-2">
            <Skeleton className="h-5 w-1/3 rounded-md" />
            <Skeleton className="h-32 w-full rounded-md" />
        </div>
    </div>
);
