import { NURSING_FACT_ANSWERS } from "@/content/nursing-answers";

export function NursingAnswerBlock({
  headingId,
  variant,
}: {
  headingId: string;
  variant: "home" | "care";
}) {
  const isHome = variant === "home";
  const sectionClass = isHome ? "premium-section premium-answers" : "care-section care-cream care-answers";
  const wrapClass = isHome ? "premium-wrap" : "care-wrap";
  const eyebrowClass = isHome ? "premium-eyebrow" : "care-eyebrow";
  const listClass = isHome ? "premium-answer-list" : "care-answer-list";
  const itemClass = isHome ? "premium-answer-item" : "care-answer-item";

  return (
    <section className={sectionClass} aria-labelledby={headingId}>
      <div className={wrapClass}>
        <p className={eyebrowClass}>Plain answers</p>
        <h2 id={headingId}>Clinical nursing and community nursing</h2>
        <div className={listClass}>
          {NURSING_FACT_ANSWERS.map((item) => (
            <article className={itemClass} key={item.id}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
