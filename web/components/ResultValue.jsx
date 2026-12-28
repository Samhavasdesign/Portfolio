import Arrow from "@/components/ui/Arrow";

/**
 * ScrollReveal counts [data-count] up as it scrolls into view, and wipes [data-wipe] in.
 * Screen readers get the real number, not the count.
 * With `still`, the final number shows from the start.
 * "0→1": the site font has no arrow, so draw it instead of falling back to another font's.
 */
export default function ResultValue({ value, still }) {
  if (still) return value;
  const [from, to] = value.split("→");
  if (to === undefined) {
    return (
      <>
        <span className="sr-only">{value}</span>
        <span aria-hidden="true" data-count>{value}</span>
      </>
    );
  }
  return (
    <span data-wipe>
      {from}
      <Arrow />
      <span className="sr-only"> to </span>
      {to}
    </span>
  );
}
