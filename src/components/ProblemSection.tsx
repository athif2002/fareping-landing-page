import { AlertCircle, Clock, RefreshCw, Search } from "lucide-react";

const problems = [
  {
    icon: RefreshCw,
    title: "Prices change daily",
    description: "Flight prices fluctuate constantly. Yesterday's deal might be gone today.",
  },
  {
    icon: Clock,
    title: "Cheapest day ≠ cheapest flight today",
    description: "Finding a cheap flight doesn't mean you found the best day to travel.",
  },
  {
    icon: Search,
    title: "Manual searching is exhausting",
    description: "Checking flight sites every day is time-consuming and frustrating.",
  },
  {
    icon: AlertCircle,
    title: "Most tools show today's prices only",
    description: "Traditional search engines don't track trends or predict price drops.",
  },
];

const ProblemSection = () => {
  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Booking flights shouldn't be this hard
          </h2>
          <p className="text-lg text-muted-foreground">
            We've all been there — endlessly refreshing flight sites, never knowing if we're getting the best deal.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <problem.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
