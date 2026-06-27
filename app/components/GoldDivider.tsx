export default function GoldDivider() {
  return (
    <div className="flex items-center gap-4 my-10">
      <div className="flex-1 h-px bg-border-gold" />
      <span className="text-gold text-xs">◆</span>
      <div className="flex-1 h-px bg-border-gold" />
    </div>
  );
}
