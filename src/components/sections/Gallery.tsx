import { Section } from "@/components/ui/Section";
import { images, site } from "@/config/site";
import type { Dictionary } from "@/lib/i18n";
import type { CustomPhoto, StripDesign } from "@/lib/site-content";
import { GalleryGrid, type GalleryItem } from "./GalleryGrid";

type Props = {
  gallery: Dictionary["gallery"];
  /** Photos uploaded in the admin, replacing the ones in public/images. */
  photos?: CustomPhoto[];
  /** Finished strip designs from the admin, replacing the sample strips. */
  designs: StripDesign[];
  showSampleNote: boolean;
};

export function Gallery({ gallery, photos, designs, showSampleNote }: Props) {
  const { captions } = gallery;
  const photo = images.gallery;
  const [portraits, weddings] = images.heroStrips;
  const classic: GalleryItem = { category: "strips", strip: portraits, caption: captions.stripClassic, size: "tall" };
  const wedding: GalleryItem = { category: "strips", strip: weddings, caption: captions.stripWedding, size: "tall" };

  const strips: GalleryItem[] = designs.length
    ? designs.map((design) => ({ category: "strips", design, caption: design.name, size: "tall" }))
    : [classic, wedding];

  // Wedding moments lead, then the booth. Order and sizes fill the grid evenly
  // (four rows on desktop, eight on phones) under "All", where strips are hidden.
  const stock: GalleryItem[] = [
    { category: "moments", src: photo.bouquet, focus: "62% 50%", caption: captions.bouquet, size: "tall" },
    { category: "moments", src: photo.wedding, caption: captions.wedding, size: "tall" },
    { category: "moments", src: photo.confetti, caption: captions.confetti, size: "wide" },
    { category: "moments", src: photo.toast, caption: captions.toast, size: "small" },
    { category: "booth", src: photo.camera, caption: captions.camera, size: "small" },
    { category: "booth", src: photo.studio, caption: captions.studio, size: "large" },
    { category: "booth", src: photo.ballroom, caption: captions.ballroom, size: "large" },
  ];

  // With uploads of any number, tiles are equal and portrait, so nothing leaves odd gaps.
  const uploaded: GalleryItem[] | undefined = photos?.map((item) => ({ ...item, size: "tall" }));
  // Uploads keep the same order: moments first, then the booth.
  const rank: Record<GalleryItem["category"], number> = { moments: 0, strips: 1, booth: 2 };
  uploaded?.sort((a, b) => rank[a.category] - rank[b.category]);
  // Strips come last; the grid shows them only under their own filter.
  const items: GalleryItem[] = [...(uploaded ?? stock), ...strips];

  return (
    <Section id="gallery" tone="charcoal" eyebrow={gallery.eyebrow} title={gallery.title} subtitle={gallery.subtitle}>
      <GalleryGrid
        items={items}
        filters={gallery.filters}
        filterLabel={gallery.filterLabel}
        stripCaption={site.name}
        zoomLabel={gallery.zoom}
        closeLabel={gallery.close}
      />
      {showSampleNote && (
        <p className="mt-8 text-center text-xs italic">{gallery.sampleNote}</p>
      )}
    </Section>
  );
}
