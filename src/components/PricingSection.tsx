import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    priceINR: "₹199",
    priceUSD: "$2.49",
    features: ["10 single-date alerts", "2 range alerts", "Email notifications", "7-day price history"],
    popular: false,
  },
  {
    name: "Traveler",
    priceINR: "₹499",
    priceUSD: "$6.49",
    features: ["25 single-date alerts", "6 range alerts", "Email + Push notifications", "30-day price history", "Priority support"],
    popular: true,
  },
  {
    name: "Pro",
    priceINR: "₹999",
    priceUSD: "$12.99",
    features: ["50 single-date alerts", "15 range alerts", "All notification channels", "90-day price history", "Priority support", "Early access to new features"],
    popular: false,
  },
];

const PricingSection = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <section id="pricing" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Simple Pricing
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Choose Your Plan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start saving on flights today. All plans include our smart price tracking technology.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              onClick={() => setSelectedPlan(plan.name)}
              className={`relative bg-card rounded-2xl p-8 border transition-all duration-300 hover:shadow-xl flex flex-col cursor-pointer ${
                selectedPlan === plan.name
                  ? "border-primary ring-2 ring-primary/50 shadow-xl scale-105 md:scale-110 z-10"
                  : plan.popular
                  ? "border-primary shadow-lg"
                  : "border-border hover:border-primary/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-foreground mb-4">{plan.name}</h3>
                <div className="space-y-1">
                  <div className="text-4xl font-bold text-foreground">{plan.priceINR}</div>
                  <div className="text-muted-foreground text-sm">{plan.priceUSD} / month</div>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "hero" : "outline"}
                className="w-full"
                size="lg"
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-12 text-sm">
          All prices are per month. Cancel anytime, no questions asked.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
