import { Button } from "@/components/ui/button";
import { ArrowRight, Plane } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-sky opacity-5" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-sky shadow-glow mb-8">
            <Plane className="w-8 h-8 text-primary-foreground" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Ready to save on your next flight?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
            Join thousands of travelers who save money effortlessly. 
            Setup takes 30 seconds. No credit card required.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" className="group">
              Start Tracking Prices
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="hero-outline" size="xl">
              Find My Cheapest Flight
            </Button>
          </div>

          {/* Social proof placeholder */}
          <p className="mt-10 text-sm text-muted-foreground">
            ✨ Trusted by early adopters saving on flights every week
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
