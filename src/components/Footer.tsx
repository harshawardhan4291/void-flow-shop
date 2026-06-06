export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="grid gap-12 md:grid-cols-4">
        <div className="col-span-2">
          <div className="mb-6 text-2xl font-bold uppercase tracking-tighter">VØID</div>
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            Architectural sports equipment for the disciplined few. Designed in Copenhagen, built
            for the grind.
          </p>
        </div>
        <div>
          <h4 className="mb-6 text-[10px] font-bold uppercase tracking-widest">Support</h4>
          <ul className="space-y-4 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">Shipping</a></li>
            <li><a href="#" className="hover:text-foreground">Sizing Guide</a></li>
            <li><a href="#" className="hover:text-foreground">Returns</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 text-[10px] font-bold uppercase tracking-widest">Social</h4>
          <ul className="space-y-4 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">Instagram</a></li>
            <li><a href="#" className="hover:text-foreground">Strava</a></li>
            <li><a href="#" className="hover:text-foreground">Journal</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-24 flex items-center justify-between border-t border-border pt-8">
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
          © 2026 VØID Labs Inc.
        </span>
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
          Built to endure
        </span>
      </div>
    </footer>
  );
}
