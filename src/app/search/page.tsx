import type { Metadata } from "next";
import ResearchHubPage from "@/app/research/page";
import { buildInstitutionalMetadata } from "@/lib/seoSchema";

export const metadata: Metadata = buildInstitutionalMetadata({
  title: "Search the Biblical, Historical & Archaeological Knowledge Base",
  description:
    "Full-text and multi-facet epistemic search across all verified artifacts, manuscripts, primary sources, people, places, events, and biblical passages in The Testament Archive.",
  canonicalPath: "/search/",
  ogType: "website",
  keywords: ["search biblical archaeology", "New Testament research database", "ancient inscriptions search"],
});

export default ResearchHubPage;
