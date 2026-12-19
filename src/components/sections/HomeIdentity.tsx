import { identities } from "@/content/identities";
import { resolveImage } from "@/lib/images";
import { IdentityExplorer, type ExplorerIdentity } from "./IdentityExplorer";

/** Server wrapper: resolves which photographs exist before hydrating the explorer. */
export function HomeIdentity() {
  const data: ExplorerIdentity[] = identities.map((idt) => {
    const img = resolveImage(idt.imageKey);
    return {
      ...idt,
      image: { src: img.src, alt: img.alt, available: img.available, label: img.placeholder.label, caption: img.placeholder.caption },
    };
  });
  const showImages = data.every((d) => d.image.available);
  return <IdentityExplorer identities={data} showImages={showImages} />;
}
