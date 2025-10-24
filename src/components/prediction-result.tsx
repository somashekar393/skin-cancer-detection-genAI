import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

type Prediction = {
  cancerType: string;
  confidence: number;
  explanation: string;
};

type PredictionResultProps = {
  data: Prediction;
};

export function PredictionResult({ data }: PredictionResultProps) {
  const confidencePercent = Math.round(data.confidence * 100);

  const getConfidenceColor = (confidence: number) => {
    if (confidence > 90) return "bg-green-500";
    if (confidence > 75) return "bg-yellow-500";
    return "bg-red-500";
  };
  
  const getBadgeVariant = (cancerType: string): "default" | "secondary" | "destructive" => {
    if (cancerType.toLowerCase().includes("benign")) {
      return "default";
    }
    if (cancerType.toLowerCase().includes("melanoma")) {
        return "destructive";
    }
    return "secondary";
  }

  return (
    <Card className="animate-in fade-in duration-500">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>AI Analysis Result</span>
          <Badge variant={getBadgeVariant(data.cancerType)}>{data.cancerType}</Badge>
        </CardTitle>
        <CardDescription>
          The AI has analyzed the provided image. Here are the findings.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <h3 className="text-sm font-medium">Prediction Confidence</h3>
            <span className="text-lg font-bold text-foreground">{confidencePercent}%</span>
          </div>
          <Progress value={confidencePercent} className="h-3" indicatorClassName={getConfidenceColor(confidencePercent)} />
          <p className="text-xs text-muted-foreground">This score represents the AI's confidence in its prediction.</p>
        </div>
        <div className="space-y-2">
            <h3 className="text-sm font-medium">AI Explanation</h3>
            <div className="p-4 bg-background rounded-md border text-sm text-muted-foreground whitespace-pre-wrap">
                {data.explanation}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
