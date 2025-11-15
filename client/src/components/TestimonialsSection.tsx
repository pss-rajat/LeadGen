import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import avatar1 from "@assets/generated_images/Testimonial_avatar_businesswoman_14703efb.png";
import avatar2 from "@assets/generated_images/Testimonial_avatar_businessman_bc2d38c4.png";
import avatar3 from "@assets/generated_images/Testimonial_avatar_professional_feafbcd6.png";

const testimonials = [
  {
    quote: "LeadGen Pro transformed our outreach. We generate 500 qualified leads monthly at a fraction of our old cost.",
    name: "Sarah Chen",
    role: "VP of Sales",
    company: "TechVenture Inc",
    avatar: avatar1,
    fallback: "SC",
  },
  {
    quote: "The AI Voice Bot handles our initial calls flawlessly. Our conversion rate jumped 40% in the first month.",
    name: "Michael Rodriguez",
    role: "Marketing Director",
    company: "Growth Solutions",
    avatar: avatar2,
    fallback: "MR",
  },
  {
    quote: "Pay-per-search pricing is genius. We only pay when we need leads, with zero waste. Highly recommended!",
    name: "Aisha Patel",
    role: "Founder & CEO",
    company: "StartSmart Consulting",
    avatar: avatar3,
    fallback: "AP",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Trusted by Sales Teams Worldwide
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our customers say about their results
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} data-testid={`card-testimonial-${index}`}>
              <CardContent className="pt-6">
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.fallback}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
