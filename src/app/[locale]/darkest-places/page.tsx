import { guideMetadata, GuideRoute } from "@/lib/guideRoute";

export const generateMetadata = guideMetadata("darkest-places");

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <GuideRoute slug="darkest-places" params={params} />;
}
