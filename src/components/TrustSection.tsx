import { Shield, Clock, Heart } from "lucide-react";

const trustPoints = [
  {
    icon: Shield,
    title: "No spam, ever",
    description: "Only relevant price alerts. Unsubscribe with one click.",
  },
  {
    icon: Clock,
    title: "Cancel anytime",
    description: "No contracts, no commitments. Use it when you need it.",
  },
  {
    icon: Heart,
    title: "We track, you relax",
    description: "Set up once, and let SkyPrice do the heavy lifting.",
  },
];

const TrustSection = () => {
  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Built for peace of mind
            </h2>
            <p className="text-lg text-muted-foreground">
              We respect your time and inbox. Simple promises we keep.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {trustPoints.map((point, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-card border border-border/50"
              >
                <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                  <point.icon className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {point.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
