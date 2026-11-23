import Section from "@/components/Section";
import SupportPanel from "@/components/SupportPanel";
import { site } from "@/data/site";

/** The support section. While supportAddress is empty, it is not on the page at all. */
export default function Support() {
  if (site.supportAddress.trim() === "") return null;

  return (
    <Section id="support" title={site.labels.support}>
      <SupportPanel
        address={site.supportAddress.trim()}
        network={site.supportNetwork.trim()}
        note={site.supportNote.trim()}
      />
    </Section>
  );
}
