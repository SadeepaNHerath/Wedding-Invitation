import { Suspense } from "react";
import { MangalaPeraheraExperience } from "@/components/perahera/MangalaPeraheraExperience";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#2A0209] flex items-center justify-center">
          <div className="h-8 w-8 rounded-full border-2 border-[#E5C48E]/40 border-t-[#E5C48E] animate-spin" />
        </div>
      }
    >
      <MangalaPeraheraExperience />
    </Suspense>
  );
}
