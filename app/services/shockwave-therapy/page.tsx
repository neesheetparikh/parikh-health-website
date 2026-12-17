import type { Metadata } from "next";
import { SITE } from "@/content/site";
import RevealObserver from "@/components/effects/RevealObserver";
import s from "../imaging-shared.module.css";

const PATH = "/services/shockwave-therapy";

export const metadata: Metadata = {
  title: "Focused Shockwave Therapy (ESWT) in Sunnyvale, CA",
  description: "Focused shockwave therapy (ESWT) with the Storz Medical DUOLITH SD1 in Sunnyvale, CA. Non-invasive treatment for chronic tendon pain, plantar fasciitis, calcific shoulder tendinitis, tennis elbow and more, guided by board-certified sports medicine physicians.",
  alternates: { canonical: `${SITE.url}${PATH}` },
};

import { BODY } from "./content";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalProcedure",
      "@id": "https://www.parikhhealth.com/services/shockwave-therapy#service",
      "name": "Focused Shockwave Therapy (ESWT)",
      "description": "Focused shockwave therapy (ESWT) with the Storz Medical DUOLITH SD1 in Sunnyvale, CA. Non-invasive treatment for chronic tendon pain, plantar fasciitis, calcific shoulder tendinitis, tennis elbow and more, guided by board-certified sports medicine physicians.",
      "provider": {
        "@id": "https://www.parikhhealth.com/#organization"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does shockwave therapy hurt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It's uncomfortable but manageable, and most people tolerate it well. Discomfort is usually greatest in the first session and over the most irritated tissue, and it eases as treatment goes on. We adjust intensity throughout."
          }
        },
        {
          "@type": "Question",
          "name": "How many sessions will I need?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most conditions respond to 3\u20135 sessions about a week apart. Calcific tendinitis and long-standing cases sometimes need a few more. Your physician will give you a plan at your first visit."
          }
        },
        {
          "@type": "Question",
          "name": "How soon will I feel better?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Some patients notice less pain after the first one or two sessions. The real tissue remodeling takes 6\u201312 weeks after the course ends, so the best results often come after the last treatment."
          }
        },
        {
          "@type": "Question",
          "name": "Is it covered by insurance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most insurance plans don't cover shockwave therapy for musculoskeletal conditions, so it's usually offered as a self-pay service. We'll give you transparent package pricing before you start. HSA and FSA funds can often be used."
          }
        },
        {
          "@type": "Question",
          "name": "Is focused shockwave the same as the \"acoustic wave\" or \"pressure wave\" therapy offered elsewhere?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not necessarily. Many devices sold as shockwave are radial (pneumatic) units that produce a pressure wave rather than a true focused shockwave. Ask any clinic which device they use. We're glad to tell you ours."
          }
        },
        {
          "@type": "Question",
          "name": "Can I keep training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually yes, with adjustments. We avoid high-impact loading for about 48 hours after each session, and our PT team adjusts your training to protect the healing tendon."
          }
        },
        {
          "@type": "Question",
          "name": "Is it safe?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Shockwave has a strong safety record when a trained clinician screens patients and selects them appropriately. The most common side effects are temporary redness, soreness, or minor bruising."
          }
        }
      ]
    }
  ]
};

export default function Page() {
  return (
    <div className={s.root}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <RevealObserver />
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </div>
  );
}
