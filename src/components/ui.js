// Tailwind class lists shared by several components.

export const container = "mx-auto w-[min(100%-2.5rem,1160px)]";

const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-6 text-[0.95rem] font-semibold transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out-expo active:scale-[0.97] disabled:cursor-progress disabled:opacity-60 [&_svg]:text-[0.85em]";

export const btn = {
  primary: `${btnBase} border-transparent bg-ink text-canvas hover:shadow-[0_0_0_4px_rgb(127_178_255/0.18),0_10px_30px_-10px_rgb(59_130_246/0.7)]`,
  ghost: `${btnBase} border-line-strong bg-white/[0.02] hover:border-muted hover:bg-white/[0.06]`,
  link: `${btnBase} border-transparent px-2 text-muted hover:text-ink`,
};

export const iconBtn =
  "inline-grid size-11 place-items-center rounded-full border border-line bg-white/[0.03] text-[1.05rem] text-muted transition duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-line-strong hover:bg-white/[0.07] hover:text-ink";

export const card =
  "relative rounded-[18px] border border-line bg-linear-to-b from-surface-2 to-surface shadow-[inset_0_1px_0_rgb(255_255_255/0.04),0_20px_40px_-24px_rgb(0_0_0/0.8)]";

export const eyebrow = "text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-accent-soft";

export const chip =
  "rounded-full border border-line bg-white/[0.03] px-3 py-1 text-[0.8rem] font-medium text-muted";

export const section = "relative py-[clamp(5rem,10vw,8rem)]";

export const sectionTitle = "text-[clamp(2rem,4.5vw,3rem)] font-bold";

export const sectionLead = "max-w-[52ch] text-[1.075rem] text-muted";

export const sectionHead = "mb-[clamp(2.5rem,5vw,3.5rem)] grid justify-items-center gap-3.5 text-center";
