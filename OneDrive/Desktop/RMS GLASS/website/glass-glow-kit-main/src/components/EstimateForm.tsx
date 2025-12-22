import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, MessageSquare, Upload, Clock } from "lucide-react";

interface EstimateFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const EstimateForm = ({ open, onOpenChange }: EstimateFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    serviceType: "",
    message: "",
    consent: false,
  });
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData, selectedFiles);
    // You can add API call here
    onOpenChange(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto p-8">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-foreground">
            Request a Free Estimate
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            Ready to get started? Fill out the form below or contact us directly
          </DialogDescription>
        </DialogHeader>

        <div className="grid lg:grid-cols-2 gap-8 mt-6">
          {/* Left Column - Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">
                  Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your full name"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone">
                  Phone <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(678) 123-4567"
                />
              </div>

              {/* Location of Service */}
              <div className="space-y-2">
                <Label htmlFor="location">
                  Location of Service (City) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="location"
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="City name"
                />
              </div>

              {/* Service Type */}
              <div className="space-y-2">
                <Label htmlFor="serviceType">
                  Service Type <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.serviceType}
                  onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
                  required
                >
                  <SelectTrigger id="serviceType">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="windows">Windows Installation</SelectItem>
                    <SelectItem value="window-repair">Window Repair</SelectItem>
                    <SelectItem value="shower-enclosure">Shower Enclosure</SelectItem>
                    <SelectItem value="custom-mirrors">Custom Mirrors</SelectItem>
                    <SelectItem value="glass-repair">Glass Repair</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your project..."
                  rows={4}
                />
              </div>

              {/* Upload Photos */}
              <div className="space-y-2">
                <Label htmlFor="photos">Upload Photos (Optional)</Label>
                <div className="relative">
                  <Input
                    type="file"
                    id="photos"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="cursor-pointer pr-10 file:hidden text-transparent"
                  />
                  {selectedFiles.length === 0 ? (
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground pointer-events-none pr-8">
                      Choose files to upload
                    </span>
                  ) : (
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-foreground pointer-events-none pr-8">
                      {selectedFiles.length} file(s) selected
                    </span>
                  )}
                  <Upload className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
                <p className="text-xs text-muted-foreground">
                  Upload photos of your project to help us provide a more accurate estimate
                </p>
              </div>

              {/* Consent Checkbox */}
              <div className="flex items-start gap-3">
                <Checkbox
                  id="consent"
                  checked={formData.consent}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, consent: checked === true })
                  }
                  className="mt-1"
                />
                <Label
                  htmlFor="consent"
                  className="text-sm text-muted-foreground cursor-pointer leading-relaxed"
                >
                  I Consent to Receive SMS Notifications, Alerts & Occasional Marketing
                  Communication from RMS Glass LLC.
                </Label>
              </div>

              {/* Submit Button */}
              <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Send Request
              </Button>
            </form>
          </div>

          {/* Right Column - Contact Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Contact Us Directly</h3>
              
              <div className="space-y-4">
                {/* Call Us */}
                <div className="bg-card rounded-lg p-4 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Call Us</p>
                      <a href="tel:+16786289852" className="text-foreground font-medium hover:text-primary transition-colors">
                        (678) 628-9852
                      </a>
                    </div>
                  </div>
                </div>

                {/* Text Us */}
                <div className="bg-card rounded-lg p-4 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Text Us</p>
                      <a href="sms:+17709103480" className="text-foreground font-medium hover:text-primary transition-colors">
                        (770) 910-3480
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email Us */}
                <div className="bg-card rounded-lg p-4 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email Us</p>
                      <a href="mailto:rmsglassllc@gmail.com" className="text-foreground font-medium hover:text-primary transition-colors">
                        rmsglassllc@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Service Area */}
                <div className="bg-card rounded-lg p-4 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Service Area</p>
                      <p className="text-foreground font-medium">North Georgia & Metro Atlanta</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-primary/10 rounded-lg p-5 border border-primary/20">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Business Hours</h4>
                  <div className="space-y-1 text-sm text-foreground">
                    <p>Monday - Friday: 8:00 AM - 4:00 PM</p>
                    <p>Saturday: Closed</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EstimateForm;

