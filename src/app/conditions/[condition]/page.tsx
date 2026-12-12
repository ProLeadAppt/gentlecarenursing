import "../../premium-editorial.css";
import { ServicePageLayout } from "@/components/sections/ServicePageLayout";
import {
  getAllConditionSlugs,
  getConditionBySlug,
} from "@/content/conditions";
import { createMetadata } from "@/lib/metadata";
import { INTEGRATIONS } from "@/config/integrations";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ condition: string }> };

const META_TITLES: Record<string, string> = {
  "multiple-sclerosis": "MS Nursing Care in Sydney",
  "motor-neurone-disease": "MND Nursing Care in Sydney",
  "parkinsons-disease": "Parkinson's Nursing Sydney",
  "spinal-cord-injury": "Spinal Injury Nursing Sydney",
  "acquired-brain-injury": "Brain Injury Nursing Sydney",
  "cerebral-palsy": "Cerebral Palsy Care Sydney",
};

const META_DESCRIPTIONS: Record<string, string> = {
  "multiple-sclerosis":
    "In-home nursing for multiple sclerosis in Sydney. Support can include medication, mobility, continence care and help during a relapse.",
  "motor-neurone-disease":
    "In-home nursing for motor neurone disease in Sydney. Support can include PEG feeding, tracheostomy care, symptom relief and family education.",
  "parkinsons-disease":
    "In-home nursing for Parkinson's disease in Sydney. Support can include medication timing, falls prevention, swallowing safety and personal care.",
  "spinal-cord-injury":
    "In-home nursing for spinal cord injury in Sydney. Support can include bowel and bladder care, pressure care and respiratory routines.",
  "acquired-brain-injury":
    "In-home nursing for acquired brain injury in Sydney. Support can include medication, falls prevention, swallowing safety and family education.",
  "cerebral-palsy":
    "In-home nursing for cerebral palsy in Sydney. Support can include daily routines, PEG feeding, pressure care and help through life stages.",
};

export async function generateStaticParams() {
  return getAllConditionSlugs().map((condition) => ({ condition }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { condition } = await params;
  const entry = getConditionBySlug(condition);
  if (!entry) return {};

  return createMetadata({
    title: META_TITLES[entry.slug] ?? entry.data.title,
    description: META_DESCRIPTIONS[entry.slug] ?? entry.data.snippetAnswer,
    canonical: `${INTEGRATIONS.siteUrl}/conditions/${entry.slug}`,
  });
}

export default async function ConditionPage({ params }: Props) {
  const { condition } = await params;
  const entry = getConditionBySlug(condition);

  if (!entry) {
    notFound();
  }

  return (
    <div className="premium-condition">
      <ServicePageLayout data={entry.data} />
    </div>
  );
}

// Only the explicitly generated content URLs are valid in this route family.
export const dynamicParams = false;
