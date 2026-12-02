export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container flex flex-col gap-2 py-8 font-mono text-xs text-muted-foreground md:flex-row md:justify-between">
        <p>© {year} Diego Maroto · Freelance Cloud &amp; DevOps Architect · Alicante, Spain</p>
        <p>EU intra-community operator (VIES)</p>
      </div>
    </footer>
  );
}
