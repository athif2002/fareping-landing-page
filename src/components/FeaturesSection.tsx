import { Calendar, Bell, DollarSign, Search, Zap, Clock } from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Cheapest date discovery",
    description: "Find the absolute cheapest day to fly within your flexible date range.",
  },
  {
    icon: Bell,
    title: "Smart price alerts",
    description: "Get notified instantly when prices drop on routes you're watching.",
  },
  {
    icon: DollarSign,
    title: "Budget notifications",
    description: "Set your max budget and we'll alert you when flights go below it.",
  },
  {
    icon: Search,
    title: "Continuous monitoring",
    description: "We track prices 24/7 so you never miss a deal.",
  },
  {
    icon: Zap,
    title: "No daily searching",
    description: "Set it and forget it. We do the work while you wait.",
  },
  {
    icon: Clock,
    title: "Historical trends",
    description: "See price history to know if now is the right time to book.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 md:py-28 bg-secondary/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything you need to fly cheaper
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful tools designed to save you money and time on every trip.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
