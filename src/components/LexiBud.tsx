/**
 * L.E.X.I.'s own small face: a leaf-green bud that opens when the drawer does. It is drawn for this site. It borrows the
 * idea of petals from the community's mark and nothing else: it is a flower seen from the side, and the mark itself is
 * never drawn, cut or recoloured here (brand-assets/BRAND-GUIDELINES.md).
 */
const PETAL = "M32 56 C17 44 19 24 32 9 C45 24 47 44 32 56Z";

export default function LexiBud({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="bud" data-open={open || undefined} aria-hidden="true">
      <g className="bud-back">
        <path d={PETAL} data-petal="-2" />
        <path d={PETAL} data-petal="2" />
        <path d={PETAL} data-petal="-1" />
        <path d={PETAL} data-petal="1" />
      </g>
      <path d={PETAL} className="bud-front" />
      <path d="M24 53 Q32 61 40 53 Q32 57.5 24 53Z" className="bud-cup" />
      <g className="bud-face">
        <ellipse cx="28" cy="35" rx="1.9" ry="2.5" />
        <ellipse cx="36" cy="35" rx="1.9" ry="2.5" />
        <path d="M28.6 41 Q32 44.2 35.4 41" />
      </g>
    </svg>
  );
}
