import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MessageSquare, Send } from "lucide-react";

export default function ContactForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    botType: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // TODO: Replace with actual API call
    console.log("Contact form submission:", formData);
    
    toast({
      title: "Request Submitted!",
      description: "Our team will contact you within 24 hours to discuss your custom AI bot requirements.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      botType: "",
      message: ""
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          <CardTitle>Request Custom AI Bot Development</CardTitle>
        </div>
        <CardDescription>
          Get a tailored AI voice bot solution designed specifically for your business needs
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                data-testid="input-contact-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="john@company.com"
                  className="pl-10"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  data-testid="input-contact-email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  className="pl-10"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  data-testid="input-contact-phone"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Company Name *</Label>
              <Input
                id="company"
                placeholder="Your Company Inc."
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                required
                data-testid="input-contact-company"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bot-type">Bot Type *</Label>
            <Select 
              value={formData.botType} 
              onValueChange={(value) => setFormData({ ...formData, botType: value })}
              required
            >
              <SelectTrigger id="bot-type" data-testid="select-bot-type">
                <SelectValue placeholder="Select the type of AI bot you need" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="outbound-sales">Outbound Sales Bot</SelectItem>
                <SelectItem value="outbound-followup">Outbound Follow-up Bot</SelectItem>
                <SelectItem value="inbound-support">Inbound Customer Support Bot</SelectItem>
                <SelectItem value="inbound-qualification">Inbound Lead Qualification Bot</SelectItem>
                <SelectItem value="appointment">Appointment Scheduling Bot</SelectItem>
                <SelectItem value="survey">Survey & Feedback Bot</SelectItem>
                <SelectItem value="custom">Custom Solution</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Project Details *</Label>
            <Textarea
              id="message"
              placeholder="Tell us about your use case, target audience, expected call volume, and any specific requirements..."
              rows={6}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              data-testid="textarea-contact-message"
            />
            <p className="text-xs text-muted-foreground">
              Include information about your industry, typical call flow, integration needs, and expected monthly call volume.
            </p>
          </div>

          <div className="bg-muted/50 p-4 rounded-md space-y-2">
            <h4 className="font-semibold text-sm text-foreground">What Happens Next?</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>✓ Our AI specialists review your requirements within 24 hours</li>
              <li>✓ Schedule a consultation call to discuss your needs in detail</li>
              <li>✓ Receive a custom proposal with timeline and pricing</li>
              <li>✓ Bot development, testing, and deployment support included</li>
            </ul>
          </div>

          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setFormData({ name: "", email: "", phone: "", company: "", botType: "", message: "" })}
              data-testid="button-reset-contact"
            >
              Reset
            </Button>
            <Button 
              type="submit" 
              size="lg"
              data-testid="button-submit-contact"
            >
              <Send className="mr-2 h-4 w-4" />
              Submit Request
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
