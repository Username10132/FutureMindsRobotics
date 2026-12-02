export function PhotoSlot({ label }: { label: string }) {
  return (
    <figure data-testid="photo-slot">
      <div className="photo-frame flex aspect-[4/3] items-end p-4">
        <figcaption className="text-sm leading-snug text-[hsl(var(--foreground)/.7)]">Photo needed: {label}</figcaption>
      </div>
    </figure>
  );
}
