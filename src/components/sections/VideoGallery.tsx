import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentField } from "@/components/edit/ContentField";
import { ContentMedia } from "@/components/edit/ContentMedia";
import { ContentQR } from "@/components/edit/ContentQR";
import { getVideos } from "@/lib/content-server";

export async function VideoGallery() {
  const { videos } = await getVideos();

  return (
    <section id="videos" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="See It Live"
          title="Video Gallery"
          description="Walk through our completed projects and hear from our happy clients."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, index) => {
            const base = `videos.videos[${index}]`;
            return (
              <div
                key={video.id}
                className="overflow-hidden rounded-2xl border border-beige-dark bg-beige/30 shadow-sm"
              >
                <ContentMedia
                  value={video.videoFolder || video.thumbnail}
                  label={`[${video.title}]`}
                  path={`${base}.videoFolder`}
                  aspect="video"
                  className="rounded-none border-0 border-b border-beige-dark"
                />
                <div className="space-y-3 p-5">
                  <h3 className="font-serif text-lg font-semibold">{video.title}</h3>
                  <ContentField
                    label="Description"
                    value={video.description}
                    path={`${base}.description`}
                    multiline
                  />
                  <ContentField label="Google Drive" value={video.driveLink} path={`${base}.driveLink`} />
                  <ContentField label="YouTube" value={video.youtubeLink} path={`${base}.youtubeLink`} />
                  <div className="flex items-start gap-4">
                    <ContentQR value={video.qrCode} path={`${base}.qrCode`} label="Scan" />
                    <ContentField
                      label="Video Folder"
                      value={video.videoFolder}
                      path={`${base}.videoFolder`}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
