import { MapPin, LineChart, Bell } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MapPin,
    title: "Enter your route",
    description: "Tell us where you want to go and your flexible date range. Setup takes 30 seconds.",
  },
  {
    number: "02",
    icon: LineChart,
    title: "We scan prices intelligently",
    description: "SkyPrice monitors prices across airlines daily, finding patterns and the cheapest dates to fly.",
  },
  {
    number: "03",
    icon: Bell,
    title: "Get notified on price drops",
    description: "Receive instant alerts when prices fall below your budget. Book with confidence.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Three simple steps to cheaper flights
          </h2>
          <p className="text-lg text-muted-foreground">
            No complicated setup. No daily effort. Just smarter flight booking.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-full h-px bg-border" />
              )}

              <div className="relative bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                {/* Step number */}
                <span className="absolute -top-4 -left-2 text-6xl font-bold text-primary/10 select-none">
                  {step.number}
                </span>

                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl gradient-sky flex items-center justify-center mb-6 shadow-glow group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-7 h-7 text-primary-foreground" />
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
