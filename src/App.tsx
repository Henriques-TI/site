import { useState, useEffect, FormEvent } from 'react';
import { 
  Monitor, 
  Wifi, 
  Server, 
  ShieldCheck, 
  Cpu, 
  Lightbulb, 
  CheckCircle2, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  ChevronRight, 
  Menu, 
  X,
  Plus,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const services = [
  {
    title: 'Reparação de Computadores',
    description: 'Diagnóstico rápido, reparação avançada e otimização de performance para desktops, laptops e tablets.',
    icon: Monitor,
  },
  {
    title: 'Redes e Wi-Fi',
    description: 'Conectividade estável e segura com configuração profissional de redes e otimização de sinal.',
    icon: Wifi,
  },
  {
    title: 'Servidores & Cloud',
    description: 'Infraestrutura confiável com backup automático, virtualização e soluções em nuvem escaláveis.',
    icon: Server,
  },
  {
    title: 'Segurança Digital',
    description: 'Proteção completa contra ameaças com monitoramento, antivírus e boas práticas de segurança.',
    icon: ShieldCheck,
  },
  {
    title: 'Software & Sistemas',
    description: 'Instalação, configuração e otimização de sistemas e aplicações para máximo desempenho.',
    icon: Cpu,
  },
  {
    title: 'Consultoria TI',
    description: 'Planejamento estratégico para modernizar sua infraestrutura e aumentar a eficiência do seu negócio.',
    icon: Lightbulb,
  },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl py-3 border-b border-slate-200' : 'bg-transparent py-6'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-3">
            <div className="bg-blue-600 h-10 w-10 flex items-center justify-center rounded-xl shadow-lg shadow-blue-200">
              <Cpu className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">SOS <span className="text-blue-600 font-medium">Informática</span></span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-0.5">Luanda • Angola</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex">
            {['Início', 'Serviços', 'Sobre', 'Contacto'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
                {item}
              </a>
            ))}
            <a 
              href="#orcamento" 
              className="bg-slate-900 text-white px-6 py-2.5 text-sm font-bold rounded-full hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
            >
              Solicitar Orçamento
            </a>
          </div>

          <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute inset-x-0 top-full bg-white px-6 py-8 shadow-2xl md:hidden border-t border-slate-100 flex flex-col gap-6"
            >
              {['Início', 'Serviços', 'Sobre', 'Contacto'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-lg font-bold text-slate-900"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a 
                href="#orcamento" 
                className="bg-blue-600 text-white py-4 rounded-2xl text-center font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                Solicitar Orçamento
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section id="início" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-2/3 bg-blue-50/50 -z-10 rounded-bl-[200px]" />
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-8">
                <ShieldCheck size={14} />
                5 Anos de Excelência Técnica
              </div>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-slate-950 leading-[1.1] mb-8 tracking-tight">
                Tecnologia que mantém você <span className="text-blue-600 italic font-medium">produtivo.</span>
              </h1>
              <p className="text-lg text-slate-500 leading-relaxed max-w-lg mb-10">
                Líder em assistência técnica profissional em Luanda. Reparação de computadores, redes e servidores com garantia e suporte 24h.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/244932976246" 
                  className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
                >
                  <MessageCircle size={22} />
                  Falar no WhatsApp
                </a>
                <a href="#services" className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold flex items-center justify-center hover:bg-slate-50 transition-all">
                  Conhecer Serviços
                </a>
              </div>
              
              <div className="mt-16 flex items-center gap-10">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-400 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full border-4 border-white bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                    <Plus size={16} />
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-display font-bold text-slate-950 leading-none">500+</div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Clientes Satisfeitos</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1000&q=80" 
                  alt="Modern Lab" 
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-blue-900/10" />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-10 -left-10 glass-card p-8 rounded-[2rem] max-w-[240px]">
                <div className="flex items-center gap-4 mb-3">
                  <div className="bg-green-100 p-2 rounded-xl text-green-600">
                    <CheckCircle2 size={24} />
                  </div>
                  <span className="font-bold text-slate-900">Garantia Total</span>
                </div>
                <p className="text-sm text-slate-500 leading-snug">Todas as nossas reparações têm garantia técnica de Luanda.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="serviços" className="py-24 lg:py-40 bg-white border-y border-slate-100">
        <div className="section-container">
          <div className="max-w-xl mb-20 text-center mx-auto">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.3em] mb-4">Nossa Especialidade</h2>
            <p className="font-display text-4xl md:text-5xl font-bold text-slate-950 mb-6">Suporte inteligente para o seu negócio</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div 
                key={service.title}
                whileHover={{ y: -10 }}
                className="bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-blue-900/5 transition-all group"
              >
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <service.icon size={32} className="text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-8">{service.description}</p>
                <div className="flex items-center gap-2 text-sm font-bold text-blue-600 group-hover:translate-x-2 transition-transform">
                  Saiba Mais
                  <ArrowRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section Content Area */}
      <section id="sobre" className="section-container overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6 pt-12">
                <div className="bg-blue-600 rounded-[2.5rem] p-8 text-white aspect-[4/5] flex flex-col justify-end">
                  <div className="text-5xl font-display font-bold mb-2 tracking-tighter">98%</div>
                  <div className="text-sm font-medium text-blue-100 opacity-80 uppercase tracking-widest">Satisfação<br />Garantida</div>
                </div>
                <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80" alt="Tech" className="rounded-[2.5rem] grayscale"  referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-6">
                <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=400&q=80" alt="Hardware" className="rounded-[2.5rem] grayscale"  referrerPolicy="no-referrer" />
                <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white aspect-[4/5] flex flex-col justify-end">
                  <div className="text-5xl font-display font-bold mb-2 tracking-tighter">24h</div>
                  <div className="text-sm font-medium text-slate-400 uppercase tracking-widest">Suporte<br />Emergencial</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.3em] mb-4 text-center lg:text-left">Por que SOS Informática?</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-slate-950 mb-8 leading-tight text-center lg:text-left">Excelência técnica ao seu alcance.</h3>
            <p className="text-lg text-slate-500 leading-relaxed mb-10 text-center lg:text-left">
              Somos especialistas em resolver problemas complexos com simplicidade. Mais do que reparar máquinas, garantimos que sua infraestrutura tecnológica esteja sempre à frente.
            </p>
            
            <div className="space-y-6">
              {[
                { title: 'Técnicos Certificados', desc: 'Profissionais com larga experiência no mercado angolano.' },
                { title: 'Atendimento Domiciliário', desc: 'Reparamos o seu equipamento onde estiver em Luanda.' },
                { title: 'Prazos Rigorosos', desc: 'Entregamos o seu equipamento no menor tempo possível.' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-5">
                  <div className="bg-blue-50 p-2.5 rounded-xl text-blue-600 mt-1">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-lg mb-1">{item.title}</div>
                    <p className="text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contacto" className="py-24 lg:py-40">
        <div className="section-container">
          <div className="bg-slate-950 rounded-[3rem] p-8 md:p-20 relative overflow-hidden text-center lg:text-left">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-[120px] -z-10" />
            
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Pronto para resolver o seu problema?</h2>
                <p className="text-xl text-slate-400 mb-12 max-w-lg">
                  Solicite um orçamento gratuito. Respondemos em menos de 24 horas com a melhor solução para si.
                </p>
                
                <div className="flex flex-col gap-8">
                  <div className="flex items-center gap-5 justify-center lg:justify-start">
                    <div className="bg-blue-600/20 p-4 rounded-2xl text-blue-400">
                      <Phone size={24} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">WhatsApp</div>
                      <div className="text-white font-bold text-xl">+244 932 976 246</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 justify-center lg:justify-start">
                    <div className="bg-blue-600/20 p-4 rounded-2xl text-blue-400">
                      <Mail size={24} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Email</div>
                      <div className="text-white font-bold text-xl">henriquescfsd@gmail.com</div>
                    </div>
                  </div>
                </div>
              </div>

              <div id="orcamento" className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative">
                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <motion.form 
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mx-1">Seu Nome</label>
                        <input required type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="Nome completo" />
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mx-1">WhatsApp</label>
                          <input required type="tel" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="+244" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mx-1">Assunto</label>
                          <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 outline-none transition-all appearance-none cursor-pointer">
                            <option>Reparação PC</option>
                            <option>Redes Wi-Fi</option>
                            <option>Consultoria</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mx-1">Mensagem</label>
                        <textarea required rows={3} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 outline-none transition-all resize-none" placeholder="Conte-nos o problema..."></textarea>
                      </div>
                      <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-3">
                        Enviar Pedido
                        <ArrowRight size={20} />
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10"
                    >
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={40} />
                      </div>
                      <h4 className="text-2xl font-bold text-slate-900 mb-2">Mensagem Enviada!</h4>
                      <p className="text-slate-500 mb-8">Obrigado pelo contacto. Em breve entraremos em contacto consigo.</p>
                      <button onClick={() => setFormSubmitted(false)} className="text-blue-600 font-bold hover:underline">Enviar outra mensagem</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-100">
        <div className="section-container flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 h-8 w-8 flex items-center justify-center rounded-lg shadow-md shadow-blue-100">
              <Cpu className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-slate-900">SOS Informática</span>
          </div>
          
          <div className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] text-center">
            © 2026 SOS Informática Luanda • Todos os direitos reservados.
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-blue-600 transition-colors">
              <MessageCircle size={20} />
            </a>
            <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-blue-600 transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
