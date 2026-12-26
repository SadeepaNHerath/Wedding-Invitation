import type { Metadata } from "next";
import { resolveModeId } from "@/data/invitationModes";
import { resolveInvitationGuest, WEDDING_CARD } from "@/data/weddingConfig";
import { InvitationShowcaseShell } from "@/components/InvitationShowcaseShell";

type SearchParamsInput = Promise<{
  to?: string;
  guest?: string;
  name?: string;
  seats?: string;
  open?: string;
  style?: string;
  lock?: string;
}>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParamsInput;
}): Promise<Metadata> {
  const params = await searchParams;
  const guest = resolveInvitationGuest(params);

  const title = guest.isPersonalized
    ? `${guest.displayName} — You're Invited to Kavindi & Dineth's Wedding · Maho`
    : `${WEDDING_CARD.couple.brideEn} & ${WEDDING_CARD.couple.groomEn} — Wedding Invitation · Yapahuwa, Maho`;

  const description = guest.isPersonalized
    ? `Warmly inviting ${guest.displayName} to celebrate Kavindi & Dineth on Saturday, 14 August 2027 at Hotel Yapahuwa Paradise, Maho (Poruwa at 9:42 AM).`
    : "You are warmly invited to celebrate the wedding and Poruwa ceremony of Kavindi & Dineth on Saturday, 14 August 2027 at Hotel Yapahuwa Paradise, Maho.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Kavindi & Dineth · 14.08.2027",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function WeddingCardPage({
  searchParams,
}: {
  searchParams: SearchParamsInput;
}) {
  const params = await searchParams;
  const guest = resolveInvitationGuest(params);
  const initialMode = resolveModeId(params.style);
  const locked = params.lock === "1" || params.lock === "true";
  const autoOpen = params.open === "1";

  return (
    <InvitationShowcaseShell
      guest={guest}
      initialMode={initialMode}
      locked={locked}
      autoOpen={autoOpen}
    />
  );
}
