import { motion } from "framer-motion";
import { Download, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Resume = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-navy-900 mb-4">Resume</h1>
            <p className="text-xl text-slate-600 mb-6">
              Download my complete resume or view the details below
            </p>
            <Button
              size="lg"
              className="bg-navy-600 hover:bg-navy-700 text-white"
            >
              <Download className="w-5 h-5 mr-2" />
              Download PDF Resume
            </Button>
          </motion.div>

          {/* Resume Content Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-8">
                <div className="text-center py-16">
                  <h2 className="text-2xl font-semibold text-navy-900 mb-4">
                    Resume Content Coming Soon
                  </h2>
                  <p className="text-slate-600 mb-8">
                    This page will contain a detailed view of my resume with all
                    experience, education, and skills. For now, you can download
                    the PDF version above.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                    <div className="bg-slate-50 rounded-lg p-6">
                      <h3 className="font-semibold text-navy-900 mb-2">
                        Experience
                      </h3>
                      <p className="text-slate-600 text-sm">
                        1 year in web development
                      </p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-6">
                      <h3 className="font-semibold text-navy-900 mb-2">
                        Education
                      </h3>
                      <p className="text-slate-600 text-sm">
                        Computer Science Degree
                      </p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-6">
                      <h3 className="font-semibold text-navy-900 mb-2">
                        Projects
                      </h3>
                      <p className="text-slate-600 text-sm">
                        1+ completed projects
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Resume;
