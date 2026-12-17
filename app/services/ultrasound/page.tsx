import type { Metadata } from "next";
import { SITE } from "@/content/site";
import RevealObserver from "@/components/effects/RevealObserver";
import s from "../imaging-shared.module.css";

const PATH = "/services/ultrasound";

export const metadata: Metadata = {
  title: "Diagnostic Musculoskeletal Ultrasound in Sunnyvale, CA",
  description: "In-office musculoskeletal (MSK) ultrasound with the FUJIFILM Sonosite LX in Sunnyvale, CA. Real-time imaging of tendons, ligaments, muscles, joints and nerves, plus ultrasound-guided injections, with no radiation.",
  alternates: { canonical: `${SITE.url}${PATH}` },
};

import { BODY } from "./content";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalTest",
      "@id": "https://www.parikhhealth.com/services/ultrasound#service",
      "name": "Diagnostic Musculoskeletal Ultrasound",
      "description": "In-office musculoskeletal (MSK) ultrasound with the FUJIFILM Sonosite LX in Sunnyvale, CA. Real-time imaging of tendons, ligaments, muscles, joints and nerves, plus ultrasound-guided injections, with no radiation.",
      "provider": {
        "@id": "https://www.parikhhealth.com/#organization"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is ultrasound as good as an MRI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For many tendon, ligament, muscle, and nerve problems, high-resolution MSK ultrasound in experienced hands is comparable to MRI, and it adds real-time motion and side-to-side comparison. For deep joint structures and bone, MRI is still better. We'll tell you which one your question needs."
          }
        },
        {
          "@type": "Question",
          "name": "Who performs the scan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Your ParikhHealth sports medicine physician performs and interprets the scan as part of your visit, so the person reading the image is the person treating you."
          }
        },
        {
          "@type": "Question",
          "name": "Is it covered by insurance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Diagnostic MSK ultrasound and ultrasound-guided procedures are commonly covered by insurance when medically necessary. Our team will check your benefits. Self-pay pricing is available."
          }
        },
        {
          "@type": "Question",
          "name": "Is it safe for kids and during pregnancy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Ultrasound uses sound waves, not ionizing radiation, so it's an excellent first choice for children, pregnant patients, and anyone who needs repeated imaging."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a referral?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not to be seen by our sports medicine team. Some insurance plans require a referral for specialist visits, so check with your plan or call us and we'll help."
          }
        },
        {
          "@type": "Question",
          "name": "Can you scan any part of the body?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our focus is musculoskeletal: shoulders, elbows, wrists, hands, hips, knees, ankles, feet, and the muscles and nerves around them. Abdominal, pelvic, cardiac, and obstetric ultrasound are referred to imaging specialists."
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
