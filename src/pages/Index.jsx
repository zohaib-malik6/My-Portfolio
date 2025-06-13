import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Code,
  Database,
  Palette,
  Send,
  ChevronDown,
  Award,
  GraduationCap,
  MapPin,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Index = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const skills = {
    frontend: [
      { name: "React", level: 95, icon: "⚛️" },
      { name: "TailwindCSS", level: 92, icon: "🎨" },
      { name: "JavaScript", level: 94, icon: "🟨" },
      { name: "HTML/CSS", level: 96, icon: "🌐" },
    ],
    backend: [
      { name: "Node.js", level: 85, icon: "🟢" },
      { name: "Firebase", level: 88, icon: "🔥" },
      { name: "MongoDB", level: 78, icon: "🍃" },
    ],
    tools: [
      { name: "Git", level: 92, icon: "🔧" },
      { name: "VS Code", level: 95, icon: "💻" },
      { name: "Figma", level: 85, icon: "🎨" },
      { name: "Webpack", level: 80, icon: "📦" },
    ],
  };

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution with React, Node.js, and Stripe integration. Features include user authentication, cart management, and order processing.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      tech: ["React", "Node.js", "PostgreSQL", "Stripe", "TailwindCSS"],
      github: "https://github.com",
      demo: "https://demo.com",
      featured: true,
    },
    {
      title: "Task Management App",
      description:
        "Collaborative project management tool with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      tech: ["React", "Firebase", "TypeScript", "Framer Motion"],
      github: "https://github.com",
      demo: "https://demo.com",
      featured: true,
    },
    {
      title: "Weather Dashboard",
      description:
        "Beautiful weather application with location-based forecasts, interactive maps, and detailed weather analytics.",
      image:
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
      tech: ["React", "OpenWeather API", "Chart.js", "CSS3"],
      github: "https://github.com",
      demo: "https://demo.com",
      featured: false,
    },
    {
      title: "Portfolio Website",
      description:
        "Modern, responsive portfolio website built with React and TailwindCSS. Features smooth animations and mobile-first design.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      tech: ["React", "TailwindCSS", "Framer Motion", "TypeScript"],
      github: "https://github.com",
      demo: "https://demo.com",
      featured: false,
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-50 via-white to-primary-50 overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-600/5 to-primary-600/5"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-navy-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Badge
                  variant="outline"
                  className="mb-4 text-navy-600 border-navy-200"
                >
                  👋 Available for freelance projects
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-4xl md:text-6xl font-bold text-navy-900 leading-tight mb-6"
              >
                Hi, I'm{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-navy-600 to-primary-600">
                  Zohaib Malik
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl text-slate-600 mb-8 leading-relaxed"
              >
                A passionate <strong>Front-End Developer</strong> specialized in
                creating beautiful, performant web applications using React,
                Node.js, and modern technologies.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 mb-12"
              >
                <Button
                  size="lg"
                  className="bg-navy-600 hover:bg-navy-700 text-white px-8 py-3"
                  onClick={() => scrollToSection("contact")}
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Hire Me
                </Button>
                <a
                  href="/Zohaib.pdf"
                  download="Zohaib_Rukhsar_Resume.pdf"
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-navy-600 text-navy-600 hover:bg-navy-50 px-8 py-3"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Resume
                  </Button>
                </a>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex justify-center lg:justify-start space-x-6"
              >
                {[
                  {
                    icon: Github,
                    href: "https://github.com/zohaib-malik6",
                    label: "GitHub",
                  },
                  {
                    icon: Linkedin,
                    href: "https://www.linkedin.com/in/zohaib-malik-0633b6357",
                    label: "LinkedIn",
                  },
                  {
                    icon: Mail,
                    href: "mailto:zohaibmalikzm401@gmail.com",
                    label: "Email",
                  },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="text-slate-500 hover:text-navy-600 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-navy-600 to-primary-600 p-2">
                  <div className="w-full h-full rounded-full bg-white p-4">
                    <img
                      src="profile.jpg"
                      alt="Zohaib Malik"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-3"
                >
                  <Code className="w-8 h-8 text-navy-600" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-3"
                >
                  <Palette className="w-8 h-8 text-primary-600" />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
            onClick={() => scrollToSection("about")}
          >
            <ChevronDown className="w-8 h-8 text-slate-400 hover:text-navy-600 transition-colors" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-navy-900 mb-4">About Me</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              I'm a dedicated Front-End developer. creating innovative web
              solutions that make a difference.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-lg text-slate-700 leading-relaxed">
                I specialize in building modern, scalable web applications using
                cutting-edge technologies. My passion lies in creating seamless
                user experiences while maintaining clean, efficient code
                architecture.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                When I'm not coding, you'll find me contributing to open-source
                projects, learning new technologies, or sharing knowledge with
                the developer community.
              </p>

              {/* Education */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-navy-900 flex items-center">
                  <GraduationCap className="w-6 h-6 mr-2 text-navy-600" />
                  Education
                </h3>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
                  <h4 className="font-semibold text-navy-800">
                    Bachelor of Computer Science
                  </h4>
                  <p className="text-slate-600">Superior University Lahore</p>
                  <p className="text-sm text-slate-500 flex items-center mt-1">
                    <Calendar className="w-4 h-4 mr-1" />
                    2022 - 2026
                  </p>
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-navy-900 flex items-center">
                  <Award className="w-6 h-6 mr-2 text-navy-600" />
                  Certifications
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    "C++ with OOP Concept",
                    "SQL Certificate from University",
                    "React Advanced Certification",
                  ].map((cert) => (
                    <div
                      key={cert}
                      className="bg-white rounded-lg p-3 shadow-sm border border-slate-200"
                    >
                      <p className="font-medium text-navy-800">{cert}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: "1+", label: "Projects Completed" },
                  { number: "1", label: "Years Experience" },
                  { number: "2+", label: "Happy Clients" },
                  { number: "24/7", label: "Support Available" },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white rounded-lg p-6 text-center shadow-sm border border-slate-200"
                  >
                    <h3 className="text-3xl font-bold text-navy-600 mb-2">
                      {stat.number}
                    </h3>
                    <p className="text-slate-600">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Contact Info Card */}
              <div className="bg-gradient-to-br from-navy-600 to-primary-600 rounded-lg p-6 text-white">
                <h3 className="text-xl font-semibold mb-4">
                  Let's Work Together
                </h3>
                <div className="space-y-3">
                  <p className="flex items-center">
                    <Mail className="w-5 h-5 mr-3" />
                    zohaibmalikzm401@gmail.com
                  </p>
                  <p className="flex items-center">
                    <MapPin className="w-5 h-5 mr-3" />
                    Lahore, Thoker Niaz Baig Ali Town
                  </p>
                </div>
                <Button
                  variant="secondary"
                  className="mt-4 w-full bg-white text-navy-600 hover:bg-slate-100"
                  onClick={() => scrollToSection("contact")}
                >
                  Get In Touch
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-navy-900 mb-4">
              Skills & Expertise
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A comprehensive overview of my technical skills and proficiency
              levels
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Frontend Skills */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-center mb-6">
                    <Code className="w-8 h-8 text-navy-600 mr-3" />
                    <h3 className="text-xl font-semibold text-navy-900">
                      Frontend
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {skills.frontend.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-700 flex items-center">
                            <span className="mr-2">{skill.icon}</span>
                            {skill.name}
                          </span>
                          <span className="text-sm text-slate-500">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Backend Skills */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-center mb-6">
                    <Database className="w-8 h-8 text-navy-600 mr-3" />
                    <h3 className="text-xl font-semibold text-navy-900">
                      Backend
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {skills.backend.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-700 flex items-center">
                            <span className="mr-2">{skill.icon}</span>
                            {skill.name}
                          </span>
                          <span className="text-sm text-slate-500">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Tools & Others */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-center mb-6">
                    <Palette className="w-8 h-8 text-navy-600 mr-3" />
                    <h3 className="text-xl font-semibold text-navy-900">
                      Tools & Others
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {skills.tools.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-700 flex items-center">
                            <span className="mr-2">{skill.icon}</span>
                            {skill.name}
                          </span>
                          <span className="text-sm text-slate-500">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-navy-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A showcase of my recent work and personal projects
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {project.featured && (
                      <Badge className="absolute top-4 left-4 bg-navy-600 text-white">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-navy-900 mb-3">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-xs"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Project Links */}
                    <div className="flex space-x-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        asChild
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 bg-navy-600 hover:bg-navy-700"
                        asChild
                      >
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* View More Projects Button */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button
              variant="outline"
              size="lg"
              className="border-navy-600 text-navy-600 hover:bg-navy-50"
            >
              <Github className="w-5 h-5 mr-2" />
              <a href="https://github.com/zohaib-malik6">View More on GitHub</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-navy-900 mb-4">
              Get In Touch
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Ready to start your next project? Let's discuss how I can help
              bring your ideas to life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-navy-900 mb-6">
                    Send me a message
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-slate-700 mb-2"
                      >
                        Full Name
                      </label>
                      <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                        className="w-full"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-slate-700 mb-2"
                      >
                        Email Address
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        className="w-full"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-slate-700 mb-2"
                      >
                        Message
                      </label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        required
                        rows={5}
                        className="w-full"
                        placeholder="Tell me about your project..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-navy-600 hover:bg-navy-700 text-white py-3"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-semibold text-navy-900 mb-6">
                  Let's start a conversation
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  I'm always interested in hearing about new projects and
                  opportunities. Whether you're a company looking to hire, or
                  you're someone looking to build something, I'd love to hear
                  from you.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    title: "Email",
                    content: "zohaibmalikzm401@gmail.com",
                    href: "mailto:zohaibmalikzm401@gmail.com",
                  },
                  {
                    icon: MapPin,
                    title: "Location",
                    content: "Lahore, Thoker Niaz Baig Ali town",
                    href: null,
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-4">
                    <div className="bg-navy-100 rounded-lg p-3">
                      <item.icon className="w-6 h-6 text-navy-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy-900">
                        {item.title}
                      </h4>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-slate-600 hover:text-navy-600 transition-colors"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-slate-600">{item.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Response Time */}
              <div className="bg-navy-50 rounded-lg p-6">
                <h4 className="font-semibold text-navy-900 mb-2">
                  Quick Response
                </h4>
                <p className="text-slate-600">
                  I typically respond to all inquiries within 24 hours. Looking
                  forward to hearing from you!
                </p>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold text-navy-900 mb-4">Follow me</h4>
                <div className="flex space-x-4">
                  {[
                    {
                      icon: Github,
                      href: "https://github.com/zohaib-malik6",
                      label: "GitHub",
                    },
                    {
                      icon: Linkedin,
                      href: "https://www.linkedin.com/in/zohaib-malik-0633b6357",
                      label: "LinkedIn",
                    },
                  ].map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      className="bg-slate-100 hover:bg-navy-600 hover:text-white p-3 rounded-lg transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="w-6 h-6" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
