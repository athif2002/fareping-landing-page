import { Button } from "@/components/ui/button";
import { ArrowRight, Bell, Calendar, TrendingDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden gradient-hero">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-slide-up">
              <TrendingDown className="w-4 h-4" />
              <span>Smart price tracking for savvy travelers</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-slide-up stagger-1">
              Stop Guessing.
              <br />
              <span className="text-gradient">Fly on the Cheapest Day.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 animate-slide-up stagger-2">
              FarePing finds the cheapest dates to fly and alerts you when prices drop. 
              Save hundreds without refreshing flight sites daily.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up stagger-3">
              <Button variant="hero" size="lg" className="group">
                Track Flight Prices
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="hero-outline" size="lg">
                How It Works
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 justify-center lg:justify-start mt-8 text-sm text-muted-foreground animate-slide-up stagger-4">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                Free to start
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                No credit card
              </span>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative lg:pl-8">
            <div className="relative">
              {/* Main card */}
              <div className="bg-card rounded-2xl shadow-lg p-6 border border-border/50 animate-slide-up stagger-2">
                {/* Flight route */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">From</p>
                    <p className="text-2xl font-bold text-foreground">NYC</p>
                    <p className="text-sm text-muted-foreground">New York</p>
                  </div>
                  <div className="flex-1 flex items-center justify-center px-4">
                    <div className="h-px flex-1 bg-border" />
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-2">
                      <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                      </svg>
                    </div>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">To</p>
                    <p className="text-2xl font-bold text-foreground">LON</p>
                    <p className="text-sm text-muted-foreground">London</p>
                  </div>
                </div>

                {/* Price visualization */}
                <div className="bg-secondary/50 rounded-xl p-4 mb-4">
                  <div className="flex items-end justify-between h-24 gap-1">
                    {[65, 80, 72, 45, 55, 48, 90, 85, 42, 70, 62, 58].map((height, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t transition-all duration-300 ${
                          i === 8 ? 'bg-accent' : 'bg-primary/30'
                        }`}
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                    <span>Mar 1</span>
                    <span>Mar 12</span>
                  </div>
                </div>

                {/* Best price indicator */}
                <div className="flex items-center justify-between p-4 bg-accent/10 rounded-xl border border-accent/20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Cheapest Date Found</p>
                      <p className="text-xs text-muted-foreground">March 9th • Save $187</p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-accent">$349</p>
                </div>
              </div>

              {/* Floating notification card */}
              <div className="absolute -top-4 -right-4 bg-card rounded-xl shadow-lg p-4 border border-border/50 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center shadow-accent">
                    <Bell className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Price Drop Alert!</p>
                    <p className="text-xs text-muted-foreground">NYC → LON dropped $52</p>
                  </div>
                </div>
              </div>

              {/* Floating calendar card */}
              <div className="absolute -bottom-4 -left-4 bg-card rounded-xl shadow-lg p-3 border border-border/50 animate-float-delay hidden md:block">
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium text-foreground">-15% this week</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
