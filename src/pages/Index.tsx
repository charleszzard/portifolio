import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Code, 
  Briefcase, 
  GraduationCap, 
  Award,
  User,
  ExternalLink,
  Download,
  Calendar,
  Target,
  Zap,
  Star,
  TrendingUp,
  Shield,
  Users,
  Brain,
  Lightbulb,
  CheckCircle
} from 'lucide-react';

export default function Portfolio() {
  const experiences = [
    {
      title: "Técnico em Manutenção de Equipamentos de Informática Júnior",
      company: "Atual",
      period: "2025 – Presente",
      duration: "Atual",
      description: "Manutenção preventiva e corretiva de computadores, suporte remoto e presencial, instalação de sistemas operacionais. Atendimento via Help Desk e Service Desk (nível 1 e 2), categorização de incidentes e orientação a usuários.",
      achievements: [
        "Suporte técnico nível 1 e 2",
        "Gestão de incidentes e Service Desk",
        "Manutenção preventiva e corretiva"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Recepcionista / Suporte TI",
      company: "N M A G COSTA",
      period: "2020 – 2022",
      duration: "2 anos",
      description: "Atendimento ao público, organização de documentos e manutenção de sistemas internos de TI.",
      achievements: [
        "Atendimento ao cliente",
        "Gestão de documentos",
        "Suporte em sistemas internos"
      ],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Recuperador de Crédito / TI",
      company: "Mapa Prestação de Serviços LTDA",
      period: "2017 – 2019, 2023 – 2024",
      duration: "3 anos",
      description: "Atuação híbrida com foco em cobrança e suporte técnico em infraestrutura de TI, servidores e manutenção de máquinas.",
      achievements: [
        "Gestão de infraestrutura de TI",
        "Manutenção de servidores",
        "Suporte técnico especializado"
      ],
      color: "from-purple-500 to-violet-500"
    },
    {
      title: "Jovem Aprendiz de Marketing",
      company: "Indústria de Massas Villoni",
      period: "2014 – 2016",
      duration: "2 anos",
      description: "Atendimento ao cliente, apoio em campanhas promocionais e representação da marca.",
      achievements: [
        "Campanhas promocionais",
        "Atendimento ao cliente",
        "Representação da marca"
      ],
      color: "from-orange-500 to-red-500"
    }
  ];

  const technicalSkills = [
    { name: "Java", level: 60, category: "Backend", color: "bg-orange-500", icon: "☕" },
    { name: "JavaScript", level: 65, category: "Frontend", color: "bg-yellow-500", icon: "⚡" },
    { name: "HTML/CSS", level: 70, category: "Frontend", color: "bg-blue-500", icon: "🎨" },
    { name: "Tailwind CSS", level: 55, category: "Styling", color: "bg-cyan-500", icon: "💨" },
    { name: "Next.js", level: 45, category: "Framework", color: "bg-gray-800", icon: "⚛️" },
    { name: "Git & GitHub", level: 65, category: "DevOps", color: "bg-green-500", icon: "🔧" },
    { name: "Vite", level: 50, category: "Build Tools", color: "bg-purple-500", icon: "⚡" },
    { name: "Hardware/Redes", level: 85, category: "Infraestrutura", color: "bg-red-500", icon: "🖥️" }
  ];

  const softSkills = [
    { name: "Trabalho em Equipe", icon: <Users className="w-5 h-5" />, description: "Colaboração efetiva em projetos" },
    { name: "Comunicação", icon: <Brain className="w-5 h-5" />, description: "Comunicação clara com colegas e usuários" },
    { name: "Resolução de Problemas", icon: <Lightbulb className="w-5 h-5" />, description: "Análise e soluções práticas" },
    { name: "Adaptabilidade", icon: <TrendingUp className="w-5 h-5" />, description: "Flexibilidade em ambientes dinâmicos" },
    { name: "Organização", icon: <Shield className="w-5 h-5" />, description: "Gestão eficiente de tarefas e tempo" },
    { name: "Proatividade", icon: <Zap className="w-5 h-5" />, description: "Iniciativa e busca por melhorias" }
  ];

  const certifications = [
    { name: "Programação em Java", issuer: "Certificação Técnica", year: "2024", icon: "☕" },
    { name: "ITIL 4 Foundation", issuer: "AXELOS", year: "2024", icon: "🏆" },
    { name: "White Belt – Gestão de Processos", issuer: "Lean Six Sigma", year: "2023", icon: "📊" },
    { name: "Pacote Office Completo", issuer: "Microsoft", year: "2023", icon: "💼" }
  ];

  const stats = [
    { label: "Anos de Experiência", value: "8+", icon: <Calendar className="w-6 h-6" /> },
    { label: "Projetos Concluídos", value: "50+", icon: <CheckCircle className="w-6 h-6" /> },
    { label: "Tecnologias", value: "15+", icon: <Code className="w-6 h-6" /> },
    { label: "Certificações", value: "4", icon: <Award className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Enhanced Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-cyan-600/10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
        
        <div className="relative container mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Main Content */}
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full px-4 py-2 border border-blue-500/30">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm text-gray-300">Disponível para oportunidades</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-white via-blue-200 to-cyan-200 bg-clip-text text-transparent">
                    Charles Júnio
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    Gomes dos Santos
                  </span>
                </h1>
                
                <div className="space-y-4">
                  <h2 className="text-2xl md:text-3xl text-gray-300 font-light">
                    Desenvolvedor Júnior & Técnico em TI
                  </h2>
                  <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
                    Desenvolvedor júnior em crescimento, especializado em suporte técnico e infraestrutura de TI. 
                    Buscando oportunidades para aplicar conhecimentos em desenvolvimento web e expandir habilidades técnicas.
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    asChild
                  >
                    <a href="mailto:cjunniior@gmail.com">
                      <Mail className="w-5 h-5 mr-2" />
                      Entre em Contato
                    </a>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-all duration-300"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download CV
                  </Button>
                </div>

                <div className="flex flex-wrap gap-6 pt-4">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-gray-300 hover:text-white hover:bg-white/10"
                    asChild
                  >
                    <a href="https://github.com/charleszzard" target="_blank" rel="noopener noreferrer">
                      <Github className="w-5 h-5 mr-2" />
                      GitHub
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-gray-300 hover:text-white hover:bg-white/10"
                    asChild
                  >
                    <a href="https://linkedin.com/in/charles-junio" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-5 h-5 mr-2" />
                      LinkedIn
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column - Stats & Contact */}
            <div className="space-y-6 animate-in fade-in slide-in-from-right duration-1000 delay-300">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <Card key={index} className="bg-white/5 backdrop-blur-sm border-white/10 text-white hover:bg-white/10 transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <div className="text-blue-400 mb-2 flex justify-center">{stat.icon}</div>
                      <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Contact */}
              <Card className="bg-white/5 backdrop-blur-sm border-white/10 text-white">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-blue-300 mb-4">Informações de Contato</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin className="w-4 h-4 text-blue-400" />
                      <span className="text-gray-300">Espírito Santo, Brasil</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="w-4 h-4 text-green-400" />
                      <a href="tel:+5527998332432" className="text-gray-300 hover:text-white transition-colors">
                        (27) 99833-2432
                      </a>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Mail className="w-4 h-4 text-purple-400" />
                      <a href="mailto:cjunniior@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                        cjunniior@gmail.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Enhanced */}
      <section className="py-20 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <User className="w-10 h-10 text-blue-400" />
              Sobre Mim
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-2 space-y-6">
                    <p className="text-lg leading-relaxed text-gray-300">
                      Sou um profissional em desenvolvimento com mais de 8 anos de experiência em TI, 
                      especializado em suporte técnico e infraestrutura. Atualmente cursando Engenharia da 
                      Computação, estou em constante aprendizado e busco oportunidades para crescer como desenvolvedor.
                    </p>
                    <p className="text-lg leading-relaxed text-gray-300">
                      Minha experiência abrange desde suporte técnico até desenvolvimento web básico, sempre 
                      focando em soluções práticas e eficientes. Tenho paixão por resolver problemas 
                      e estou ansioso para contribuir em projetos desafiadores.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="text-center">
                      <Target className="w-12 h-12 text-blue-400 mx-auto mb-2" />
                      <h3 className="text-xl font-semibold text-blue-300">Objetivo</h3>
                      <p className="text-sm text-gray-400 mt-2">
                        Crescer como desenvolvedor e contribuir para projetos inovadores
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section - Enhanced */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <Briefcase className="w-10 h-10 text-green-400" />
              Experiência Profissional
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-blue-400 mx-auto rounded-full"></div>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500 hidden md:block"></div>
              
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative">
                    {/* Timeline dot */}
                    <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-slate-900 hidden md:block"></div>
                    
                    <Card className="md:ml-16 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/15 transition-all duration-300 hover:scale-[1.02] group">
                      <CardHeader>
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                          <div>
                            <CardTitle className="text-xl text-blue-300 group-hover:text-blue-200 transition-colors">
                              {exp.title}
                            </CardTitle>
                            <CardDescription className="text-purple-300 font-semibold text-lg">
                              {exp.company}
                            </CardDescription>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white border-none">
                              {exp.duration}
                            </Badge>
                            <span className="text-sm text-gray-400">{exp.period}</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                        <div className="space-y-2">
                          <h4 className="text-sm font-semibold text-blue-300">Principais Conquistas:</h4>
                          <div className="grid md:grid-cols-3 gap-2">
                            {exp.achievements.map((achievement, i) => (
                              <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                                <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                                {achievement}
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section - Enhanced */}
      <section className="py-20 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <Code className="w-10 h-10 text-purple-400" />
              Habilidades & Competências
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
          </div>
          
          <div className="max-w-7xl mx-auto space-y-12">
            {/* Technical Skills */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-300 flex items-center gap-2">
                  <Code className="w-6 h-6" />
                  Habilidades Técnicas
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Tecnologias e ferramentas em desenvolvimento
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {technicalSkills.map((skill, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{skill.icon}</span>
                          <span className="font-medium text-gray-300">{skill.name}</span>
                        </div>
                        <Badge variant="outline" className="text-xs text-gray-400 border-gray-600">
                          {skill.category}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <Progress value={skill.level} className="h-2" />
                        <div className="text-xs text-gray-400 text-right">{skill.level}%</div>
                      </div>
                    </div>
                  ))}
                </div>
                <Separator className="bg-white/20 my-6" />
                <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Montagem e manutenção de computadores
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Suporte a hardware, software e redes
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Soft Skills */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="text-2xl text-pink-300 flex items-center gap-2">
                  <Brain className="w-6 h-6" />
                  Competências Comportamentais
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Habilidades interpessoais e organizacionais
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {softSkills.map((skill, index) => (
                    <div key={index} className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group">
                      <div className="flex items-start gap-3">
                        <div className="text-pink-400 group-hover:text-pink-300 transition-colors">
                          {skill.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-300 mb-1">{skill.name}</h3>
                          <p className="text-sm text-gray-400">{skill.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Education & Certifications - Enhanced */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <GraduationCap className="w-10 h-10 text-yellow-400" />
              Formação & Certificações
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto rounded-full"></div>
          </div>
          
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
            {/* Education */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="text-2xl text-yellow-300 flex items-center gap-2">
                  <GraduationCap className="w-6 h-6" />
                  Formação Acadêmica
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="p-6 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-lg border border-yellow-500/20">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-blue-300">Bacharelado em Engenharia da Computação</h3>
                        <p className="text-gray-300 font-medium">FAESA - Centro Universitário</p>
                      </div>
                      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-none">
                        Em andamento
                      </Badge>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-purple-400" />
                        <span className="text-gray-300">7º período atual</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-green-400" />
                        <span className="text-gray-300">Conclusão: 2027</span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-400">Progresso do curso</span>
                        <span className="text-gray-300">70%</span>
                      </div>
                      <Progress value={70} className="h-2" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="text-2xl text-orange-300 flex items-center gap-2">
                  <Award className="w-6 h-6" />
                  Certificações Profissionais
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {certifications.map((cert, index) => (
                    <div key={index} className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group">
                      <div className="flex items-center gap-4">
                        <div className="text-2xl">{cert.icon}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-300 group-hover:text-white transition-colors">
                            {cert.name}
                          </h3>
                          <p className="text-sm text-gray-400">{cert.issuer}</p>
                        </div>
                        <Badge variant="outline" className="text-xs text-gray-400 border-gray-600">
                          {cert.year}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <Mail className="w-10 h-10 text-blue-400" />
              Vamos Trabalhar Juntos
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"></div>
            <p className="text-xl text-gray-400 mt-6 max-w-2xl mx-auto">
              Estou sempre aberto a novas oportunidades e projetos desafiadores. 
              Entre em contato para discutirmos como posso contribuir para sua equipe.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold text-blue-300 mb-6">Informações de Contato</h3>
                    
                    <div className="space-y-4">
                      <a 
                        href="mailto:cjunniior@gmail.com"
                        className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group"
                      >
                        <Mail className="w-6 h-6 text-purple-400 group-hover:text-purple-300" />
                        <div>
                          <p className="text-gray-400 text-sm">Email</p>
                          <p className="text-white group-hover:text-purple-300 transition-colors">
                            cjunniior@gmail.com
                          </p>
                        </div>
                      </a>
                      
                      <a 
                        href="tel:+5527998332432"
                        className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group"
                      >
                        <Phone className="w-6 h-6 text-green-400 group-hover:text-green-300" />
                        <div>
                          <p className="text-gray-400 text-sm">Telefone</p>
                          <p className="text-white group-hover:text-green-300 transition-colors">
                            (27) 99833-2432
                          </p>
                        </div>
                      </a>
                      
                      <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
                        <MapPin className="w-6 h-6 text-blue-400" />
                        <div>
                          <p className="text-gray-400 text-sm">Localização</p>
                          <p className="text-white">Rua Dario Araújo, 75 – Espírito Santo</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold text-purple-300 mb-6">Redes Sociais</h3>
                    
                    <div className="space-y-4">
                      <a 
                        href="https://github.com/charleszzard" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group"
                      >
                        <Github className="w-6 h-6 text-gray-400 group-hover:text-white" />
                        <div className="flex-1">
                          <p className="text-gray-400 text-sm">GitHub</p>
                          <p className="text-white group-hover:text-blue-300 transition-colors">
                            @charleszzard
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-gray-300" />
                      </a>
                      
                      <a 
                        href="https://linkedin.com/in/charles-junio" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group"
                      >
                        <Linkedin className="w-6 h-6 text-blue-400 group-hover:text-blue-300" />
                        <div className="flex-1">
                          <p className="text-gray-400 text-sm">LinkedIn</p>
                          <p className="text-white group-hover:text-blue-300 transition-colors">
                            Charles Junio
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-gray-300" />
                      </a>
                    </div>

                    <div className="pt-6">
                      <Button 
                        size="lg" 
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                        asChild
                      >
                        <a href="mailto:cjunniior@gmail.com">
                          <Mail className="w-5 h-5 mr-2" />
                          Enviar Email
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="py-12 bg-black/30 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4">
            <div className="flex justify-center items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Code className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Charles Júnio</span>
            </div>
            <p className="text-gray-400">
              © 2025 Charles Junio Gomes dos Santos. Desenvolvido com ❤️ e muito código.
            </p>
            <p className="text-sm text-gray-500">
              Disponível para oportunidades • Espírito Santo, Brasil
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}