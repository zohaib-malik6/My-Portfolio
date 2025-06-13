import { motion } from "framer-motion";
import {
  ArrowLeft,
  Code,
  Palette,
  Database,
  Globe,
  Smartphone,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description:
        "Custom websites and web applications built with modern technologies",
      features: [
        "React/Next.js",
        "Responsive Design",
        "Performance Optimization",
        "SEO Ready",
      ],
      price: "Starting at $2,500",
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description:
        "Cross-platform mobile apps that work seamlessly on iOS and Android",
      features: [
        "React Native",
        "Native Performance",
        "App Store Optimization",
        "Push Notifications",
      ],
      price: "Starting at $4,000",
    },
    {
      icon: Database,
      title: "Backend Development",
      description: "Scalable server-side solutions and API development",
      features: [
        "Node.js/Python",
        "Database Design",
        "API Development",
        "Cloud Deployment",
      ],
      price: "Starting at $3,000",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description:
        "Beautiful, user-friendly designs that convert visitors to customers",
      features: [
        "Figma Design",
        "User Research",
        "Prototyping",
        "Design Systems",
      ],
      price: "Starting at $1,500",
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Speed up your existing website and improve user experience",
      features: [
        "Code Optimization",
        "Image Compression",
        "Caching Strategies",
        "Core Web Vitals",
      ],
      price: "Starting at $1,000",
    },
    {
      icon: Code,
      title: "Code Review & Consulting",
      description:
        "Expert consultation on your existing codebase and architecture",
      features: [
        "Code Audit",
        "Best Practices",
        "Architecture Review",
        "Technical Guidance",
      ],
      price: "Starting at $800",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Button
              variant="ghost"
              className="text-slate-600 hover:text-navy-600"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Portfolio
            </Button>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl font-bold text-navy-900 mb-4">
              My Services
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              I offer a comprehensive range of development services to help
              bring your ideas to life. From concept to deployment, I've got you
              covered.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <div className="bg-navy-100 rounded-lg p-3 w-fit mb-4 group-hover:bg-navy-600 transition-colors">
                        <service.icon className="w-8 h-8 text-navy-600 group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-xl font-semibold text-navy-900 mb-2">
                        {service.title}
                      </h3>
                      <p className="text-slate-600 mb-4">
                        {service.description}
                      </p>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-navy-900 mb-2">
                        Includes:
                      </h4>
                      <ul className="space-y-1">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="text-sm text-slate-600 flex items-center"
                          >
                            <span className="w-1.5 h-1.5 bg-navy-600 rounded-full mr-2"></span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-slate-200 pt-4">
                      <Badge variant="secondary" className="mb-4">
                        {service.price}
                      </Badge>
                      <Button className="w-full bg-navy-600 hover:bg-navy-700">
                        Get Started
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gradient-to-br from-navy-600 to-primary-600 rounded-2xl p-8 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Let's discuss your requirements and bring your vision to life
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-navy-600 hover:bg-slate-100"
              >
                Schedule a Call
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-navy-600"
              >
                Get a Quote
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Services;
