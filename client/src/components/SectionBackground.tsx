export function SectionLight({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {children}
    </div>
  );
}

export function SectionColored({ children, className = "", color = "primary" }: { children: React.ReactNode; className?: string; color?: "primary" | "secondary" | "muted" }) {
  const colors = {
    primary: "bg-primary/5",
    secondary: "bg-secondary/5",
    muted: "bg-muted/30"
  };
  
  return (
    <div className={`relative ${colors[color]} ${className}`}>
      {children}
    </div>
  );
}
