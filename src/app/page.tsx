import { Suspense } from "react";
import { IvoryNilameExperience } from "@/components/nilame/IvoryNilameExperience";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#E8E0D1] flex items-center justify-center">
          <div className="h-8 w-8 rounded-full border-2 border-[#C7B38B]/40 border-t-[#A98A4A] animate-spin" />
        </div>
      }
    >
      <IvoryNilameExperience />
    </Suspense>
  );
}
