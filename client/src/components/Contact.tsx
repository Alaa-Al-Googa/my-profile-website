import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Message Sent!",
        description: data.message,
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 bg-primary-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text">Get In Touch</h2>
          <div className="w-24 h-1 bg-accent-gold mx-auto mb-4"></div>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Ready to bring your mobile app idea to life? Let's discuss your project and create something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white">Let's Connect</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-envelope text-primary-dark text-lg"></i>
                  </div>
                  <div>
                    <span className="text-text-muted text-sm">Email</span>
                    <p className="text-white font-medium" data-testid="text-email">
                      alaagooga2000@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-phone text-primary-dark text-lg"></i>
                  </div>
                  <div>
                    <span className="text-text-muted text-sm">Phone</span>
                    <p className="text-white font-medium" data-testid="text-phone">
                      +1 (555) 123-4567
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-map-marker-alt text-primary-dark text-lg"></i>
                  </div>
                  <div>
                    <span className="text-text-muted text-sm">Location</span>
                    <p className="text-white font-medium" data-testid="text-location">
                      Available for Remote Work
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-white">Follow Me</h4>
              <div className="flex space-x-4">
                <a
                  href="https://www.linkedin.com/in/alaaalquqa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-secondary-dark rounded-full flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-primary-dark transition-all duration-300"
                  data-testid="social-linkedin"
                >
                  <i className="fab fa-linkedin text-xl"></i>
                </a>
                <a
                  href="https://github.com/Alaa-Al-Googa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-secondary-dark rounded-full flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-primary-dark transition-all duration-300"
                  data-testid="social-github"
                >
                  <i className="fab fa-github text-xl"></i>
                </a>
                <a
                  href="https://twitter.com/alaa_quqa2000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-secondary-dark rounded-full flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-primary-dark transition-all duration-300"
                  data-testid="social-twitter"
                >
                  <i className="fab fa-twitter text-xl"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-secondary-dark p-8 rounded-xl">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-text-muted">Full Name</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Your full name"
                          className="bg-primary-dark border-gray-600 text-white focus:ring-accent-gold focus:border-transparent"
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-text-muted">Email Address</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          placeholder="your.email@example.com"
                          className="bg-primary-dark border-gray-600 text-white focus:ring-accent-gold focus:border-transparent"
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-text-muted">Project Details</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          rows={5}
                          placeholder="Tell me about your project..."
                          className="bg-primary-dark border-gray-600 text-white focus:ring-accent-gold focus:border-transparent resize-none"
                          data-testid="textarea-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-accent-gold text-primary-dark hover:bg-yellow-500 transition-all duration-300 transform hover:scale-105"
                  data-testid="button-submit"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
