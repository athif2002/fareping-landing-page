import { Check, X } from "lucide-react";

const comparisons = [
  {
    feature: "Price search",
    others: "One-time search",
    fareping: "Continuous intelligence",
  },
  {
    feature: "Date flexibility",
    others: "Fixed dates only",
    fareping: "Flexible date ranges",
  },
  {
    feature: "User effort",
    others: "Manual daily checks",
    fareping: "Fully automated",
  },
  {
    feature: "Price alerts",
    others: "Basic or none",
    fareping: "Smart budget-based alerts",
  },
  {
    feature: "Best day to fly",
    others: "Shows today's prices",
    fareping: "Finds cheapest day",
  },
];

const ComparisonSection = () => {
  return (
    <section id="comparison" className="py-20 md:py-28">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Why FarePing
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Built different. Built smarter.
          </h2>
          <p className="text-lg text-muted-foreground">
            See how FarePing compares to traditional flight search tools.
          </p>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block max-w-4xl mx-auto">
          <div className="rounded-2xl border border-border overflow-hidden bg-card">
            {/* Header */}
            <div className="grid grid-cols-3 bg-secondary/50">
              <div className="p-4 font-medium text-muted-foreground">Feature</div>
              <div className="p-4 font-medium text-muted-foreground text-center border-l border-border">
                Other Tools
              </div>
              <div className="p-4 font-medium text-primary text-center border-l border-border bg-primary/5">
                FarePing
              </div>
            </div>

            {/* Rows */}
            {comparisons.map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-3 border-t border-border"
              >
                <div className="p-4 text-foreground font-medium">
                  {row.feature}
                </div>
                <div className="p-4 text-center text-muted-foreground border-l border-border flex items-center justify-center gap-2">
                  <X className="w-4 h-4 text-destructive/60" />
                  {row.others}
                </div>
                <div className="p-4 text-center text-foreground border-l border-border bg-primary/5 flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  {row.fareping}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-4">
          {comparisons.map((row, index) => (
            <div key={index} className="rounded-xl border border-border bg-card p-4">
              <h4 className="font-semibold text-foreground mb-3">{row.feature}</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <X className="w-4 h-4 text-destructive/60 shrink-0" />
                  <span>Others: {row.others}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground bg-primary/5 p-2 rounded-lg">
                  <Check className="w-4 h-4 text-green-500 shrink-0" />
                  <span>FarePing: {row.fareping}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
