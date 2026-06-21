import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Portfolio } from "@/components/sections/Portfolio";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { VideoGallery } from "@/components/sections/VideoGallery";

export default function PortfolioPage() {
  return (
    <>
      <div className="bg-beige pt-12 pb-4">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <SectionHeading
            eyebrow="Full Portfolio"
            title="Our Completed Projects"
            description="Browse residential and commercial interiors. Replace placeholders with your project photos and Google Drive links."
            align="left"
          />
          <Link href="/" className="mt-4 inline-block text-sm text-gold hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>
      <Portfolio showHeading={false} showFullPortfolioLink={false} />
      <BeforeAfter />
      <VideoGallery />
    </>
  );
}
