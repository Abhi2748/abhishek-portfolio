import { TICKER_ITEMS } from "@/lib/data";

function TickerRow() {
  return (
    <div className="flex gap-10 whitespace-nowrap pr-10 font-mono text-[13px] text-os-dim">
      {TICKER_ITEMS.map((item) => (
        <span key={item} className="flex items-center gap-10">
          <span>{item}</span>
          <span className="text-os-accent">◆</span>
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div className="overflow-hidden border-y border-os-border bg-[rgba(13,15,20,0.6)] backdrop-blur-[6px]">
      <div className="flex w-max animate-ticker py-3.5">
        <TickerRow />
        <TickerRow />
      </div>
    </div>
  );
}
