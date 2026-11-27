
import {
  Headphones,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";

const benefits = [
  {
    title: "Fast Delivery",
    description: "Convenient delivery for your purchases.",
    icon: Truck,
  },
  {
    title: "Secure Shopping",
    description: "A simple and reliable shopping experience.",
    icon: ShieldCheck,
  },
  {
    title: "Customer Support",
    description: "We're here to help with your questions.",
    icon: Headphones,
  },
  {
    title: "Easy Returns",
    description: "A straightforward returns experience.",
    icon: RefreshCw,
  },
];

export function BenefitsSection() {
  return (
    <section className="grid grid-cols-1 gap-6 border-t border-border py-10 sm:grid-cols-2 lg:grid-cols-4">
      {benefits.map((benefit) => {
        const Icon = benefit.icon;

        return (
          <div key={benefit.title} className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-brand-primary">
              <Icon className="size-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-semibold">
                {benefit.title}
              </h3>

              <p className="text-xs leading-5 text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
