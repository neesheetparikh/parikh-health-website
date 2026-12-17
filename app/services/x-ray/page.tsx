import type { Metadata } from "next";
import { SITE } from "@/content/site";
import RevealObserver from "@/components/effects/RevealObserver";
import s from "../imaging-shared.module.css";

const PATH = "/services/x-ray";

export const metadata: Metadata = {
  title: "In-Office X-Ray in Sunnyvale, CA",
  description: "In-office digital X-ray for hands, wrists, elbows, feet, ankles and more with the FDA-cleared OXOS MC2 in Sunnyvale, CA. Get imaged, diagnosed and treated in one visit.",
  alternates: { canonical: `${SITE.url}${PATH}` },
};

import { BODY } from "./content";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalTest",
      "@id": "https://www.parikhhealth.com/services/x-ray#service",
      "name": "In-Office X-Ray",
      "description": "In-office digital X-ray for hands, wrists, elbows, feet, ankles and more with the FDA-cleared OXOS MC2 in Sunnyvale, CA. Get imaged, diagnosed and treated in one visit.",
      "provider": {
        "@id": "https://www.parikhhealth.com/#organization"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is a portable X-ray as good as a regular X-ray?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For the extremities, yes. That's what the OXOS MC2 is FDA-cleared and designed for. It produces diagnostic-quality digital images. Larger body areas such as the chest and spine still need a full-size system, and we refer those out."
          }
        },
        {
          "@type": "Question",
          "name": "Is it covered by insurance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "X-rays are generally covered when medically necessary, subject to your plan's deductible and copay. Our team can verify your benefits. Self-pay pricing is available."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need an appointment just for an X-ray?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "X-rays are done as part of a visit with one of our clinicians, who decides whether imaging is needed. Book an injury or sports medicine visit and we'll take it from there."
          }
        },
        {
          "@type": "Question",
          "name": "Can you X-ray my child?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The MC2's clearance covers pediatric patients, and we use pediatric settings to keep exposure as low as possible."
          }
        },
        {
          "@type": "Question",
          "name": "What if the X-ray is normal but it still hurts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Some injuries, such as early stress fractures, some scaphoid fractures, and soft-tissue tears, don't show on a first X-ray. We may use ultrasound, repeat the X-ray in 10\u201314 days, or order an MRI."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get a copy of my images?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Your images become part of your medical record, and we can share them with you or with another physician on request."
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
