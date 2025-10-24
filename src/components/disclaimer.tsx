import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function Disclaimer() {
  return (
    <Alert variant="destructive" className="max-w-4xl mx-auto">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Important Disclaimer</AlertTitle>
      <AlertDescription>
        This tool provides an AI-powered analysis and is for informational purposes only. It is not a medical diagnosis. The prediction is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
      </AlertDescription>
    </Alert>
  );
}
