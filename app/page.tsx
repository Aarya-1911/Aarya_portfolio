import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Linkedin, ExternalLink, Award, GraduationCap, Code, Database, Brain } from "lucide-react"
import Image from "next/image"
import { MessageCircle } from "lucide-react"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <nav className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-800">Aarya Kumari</h1>
            <div className="flex gap-4">
              <Button variant="ghost" size="sm" asChild>
                <a href="#about">About</a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="#projects">Projects</a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="#skills">Skills</a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="#contact">Contact</a>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold text-slate-800 mb-6">
                Computer Science
                <span className="text-blue-600 block">Engineering Student</span>
              </h2>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Passionate about Software Development, Data Analytics and creating innovative solutions. Currently
                pursuing B.E. in CSE with 8.53 CGPA.
              </p>
              <div className="flex gap-4">
                <Button asChild>
                  <a href="#projects">View Projects</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="mailto:aarya2003kumari@gmail.com">Get In Touch</a>
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-60 h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl">
                  <Image
                    src="/images/aarya-profile.jpg"
                    alt="Aarya Kumari"
                    width={320}
                    height={320}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-full shadow-lg">
                  <Code className="w-8 h-8" />
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-slate-800">About Me</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <GraduationCap className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2">Education</h4>
                <p className="text-slate-600">B.E. Computer Science Engineering</p>
                <p className="text-blue-600 font-semibold">CGPA: 8.53</p>
                <p className="text-sm text-slate-500">Gopalan College (2022-Present)</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Brain className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2">Specialization</h4>
                <p className="text-slate-600">Machine Learning & Data Analytics</p>
                <p className="text-green-600 font-semibold">87% ML Accuracy</p>
                <p className="text-sm text-slate-500">Wine Quality Prediction</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Database className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2">Development</h4>
                <p className="text-slate-600">Full-Stack Web Development</p>
                <p className="text-purple-600 font-semibold">React.js & MongoDB</p>
                <p className="text-sm text-slate-500">E-commerce Systems</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-slate-800">Featured Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Wine Quality Prediction */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Brain className="w-8 h-8 text-blue-600" />
                  <Badge variant="secondary">Machine Learning</Badge>
                </div>
                <h4 className="text-xl font-semibold mb-3">Wine Quality Prediction</h4>
                <p className="text-slate-600 mb-4">
                  ML model using Random Forest, kNN, and Logistic Regression achieving 87% accuracy.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline">Python</Badge>
                  <Badge variant="outline">Pandas</Badge>
                  <Badge variant="outline">Scikit-learn</Badge>
                  <Badge variant="outline">Matplotlib</Badge>
                </div>
                <div className="flex items-center text-green-600 font-semibold">
                  <Award className="w-4 h-4 mr-2" />
                  87% Accuracy
                </div>
              </CardContent>
            </Card>

            {/* E-Commerce Website */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Code className="w-8 h-8 text-green-600" />
                  <Badge variant="secondary">Full-Stack</Badge>
                </div>
                <h4 className="text-xl font-semibold mb-3">E-Commerce Platform</h4>
                <p className="text-slate-600 mb-4">
                  Complete e-commerce system built with Agile-Scrum methodology for iterative development.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline">React.js</Badge>
                  <Badge variant="outline">MongoDB</Badge>
                  <Badge variant="outline">Agile-Scrum</Badge>
                </div>
                <div className="flex items-center text-blue-600 font-semibold">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Full System
                </div>
              </CardContent>
            </Card>

            {/* Mood-Based Food Recommendation */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Database className="w-8 h-8 text-purple-600" />
                  <Badge variant="secondary">Web App</Badge>
                </div>
                <h4 className="text-xl font-semibold mb-3">Mood-Based Food Recommender</h4>
                <p className="text-slate-600 mb-4">
                  Interactive website that suggests meals based on user's current mood and preferences.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline">HTML</Badge>
                  <Badge variant="outline">CSS</Badge>
                  <Badge variant="outline">JavaScript</Badge>
                </div>
                <div className="flex items-center text-purple-600 font-semibold">
                  <Brain className="w-4 h-4 mr-2" />
                  Smart Recommendations
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-slate-800">Technical Skills</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6">
              <CardContent className="pt-0">
                <h4 className="text-lg font-semibold mb-4 text-blue-600">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge>Python</Badge>
                  <Badge>Java</Badge>
                  <Badge>JavaScript</Badge>
                  <Badge>C++</Badge>
                  <Badge>SQL</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="pt-0">
                <h4 className="text-lg font-semibold mb-4 text-green-600">Web Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge>React.js</Badge>
                  <Badge>HTML</Badge>
                  <Badge>CSS</Badge>
                  <Badge>MongoDB</Badge>
                  <Badge>MySQL</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="pt-0">
                <h4 className="text-lg font-semibold mb-4 text-purple-600">Data & ML</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge>Pandas</Badge>
                  <Badge>NumPy</Badge>
                  <Badge>Scikit-learn</Badge>
                  <Badge>Matplotlib</Badge>
                  <Badge>Tableau</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="pt-0">
                <h4 className="text-lg font-semibold mb-4 text-orange-600">Tools & Concepts</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge>VS Code</Badge>
                  <Badge>Power BI</Badge>
                  <Badge>SDLC</Badge>
                  <Badge>Agile</Badge>
                  <Badge>OOPs</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-slate-800">Certifications</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6">
              <CardContent className="pt-0">
                <div className="flex items-start gap-4">
                  <Award className="w-8 h-8 text-blue-600 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold mb-2">Data Visualization: Empowering Business</h4>
                    <p className="text-slate-600 mb-2">Tata Group (Forage)</p>
                    <p className="text-sm text-slate-500">
                      Performed data analysis, visualization, and reporting using real Tata business scenarios.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="p-6">
              <CardContent className="pt-0">
                <div className="flex items-start gap-4">
                  <Award className="w-8 h-8 text-green-600 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold mb-2">Data Analytics Job Simulation</h4>
                    <p className="text-slate-600 mb-2">Deloitte Australia (Forage)</p>
                    <p className="text-sm text-slate-500">
                      Built Tableau dashboard and used Excel for data classification and business insights.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section> */}
      
{/* Certifications */}
<section className="py-16 px-6">
  <div className="max-w-6xl mx-auto">
    <h3 className="text-3xl font-bold text-center mb-12 text-slate-800">Certifications</h3>
    <div className="grid md:grid-cols-2 gap-8">
      
      {/* Tata Group Certificate */}
      <Card className="p-6">
        <CardContent className="pt-0">
          <div className="flex items-start gap-4">
            <Award className="w-8 h-8 text-blue-600 mt-1" />
            <div>
              <h4 className="text-lg font-semibold mb-2">Data Visualization: Empowering Business</h4>
              <p className="text-slate-600 mb-2">Tata Group (Forage)</p>
              <p className="text-sm text-slate-500 mb-2">
                Performed data analysis, visualization, and reporting using real Tata business scenarios.
              </p>
              <Button 
                variant="outline" 
                size="sm" 
                asChild 
                className="mt-2 text-blue-600 border-blue-600 hover:bg-blue-600 hover:text-white"
              >
                <a 
                  href="/images/tata -certi.jpg" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  View Certificate
                </a>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Deloitte Certificate */}
      <Card className="p-6">
        <CardContent className="pt-0">
          <div className="flex items-start gap-4">
            <Award className="w-8 h-8 text-green-600 mt-1" />
            <div>
              <h4 className="text-lg font-semibold mb-2">Data Analytics Job Simulation</h4>
              <p className="text-slate-600 mb-2">Deloitte Australia (Forage)</p>
              <p className="text-sm text-slate-500 mb-2">
                Built Tableau dashboard and used Excel for data classification and business insights.
              </p>
              <Button 
                variant="outline" 
                size="sm" 
                asChild 
                className="mt-2 text-green-600 border-green-600 hover:bg-green-600 hover:text-white"
              >
                <a 
                  href="/images/deloitte-certi.jpg" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  View Certificate
                </a>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

    </div>
  </div>
</section>



      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 bg-slate-800 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-8">Let's Connect</h3>
          <p className="text-xl text-slate-300 mb-8">
            Open to opportunities in Software Development and Data Analytics
          </p>
          <div className="flex justify-center gap-6">
            <Button
              variant="outline"
              size="lg"
              asChild
              className="text-white border-white hover:bg-white hover:text-slate-800 bg-transparent"
            >
              <a href="mailto:aarya2003kumari@gmail.com" className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Email
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="text-white border-white hover:bg-white hover:text-slate-800 bg-transparent"
            >
              <a href="https://www.linkedin.com/in/aarya-kumari" className="flex items-center gap-2">
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="text-white border-white hover:bg-white hover:text-slate-800 bg-transparent"
            >
              <a href="tel:+918951851189" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call   
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="text-white border-white hover:bg-white hover:text-slate-800 bg-transparent"
            >
              <a
                href="https://wa.me/918951851189"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </Button>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-slate-900 text-slate-400 text-center">
        <p>&copy; 2025 Aarya Kumari. Built with Next.js and Tailwind CSS.</p>
      </footer>
    </div>
  )
}
