'use client';
import Link from 'next/link';
import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Shield, Flame, Users, Award, Zap, Phone, Mail, MapPin, X } from 'lucide-react';
import { siteConfig } from '@/config/content';


const footerLinks: Record<string, string> = {
  // Servicios
  Brigadas: '/servicios/brigadas',
  Capacitación: '/servicios/capacitacion',
  MATPEL: '/servicios/matpel',

  // Empresa
  Nosotros: '/nosotros',
  Blog: '/blog',
  Contacto: '/contacto',

  // Legal
  Privacidad: '/legal/privacidad',
  'Términos': '/legal/terminos',
  Cookies: '/legal/cookies',
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const [formData, setFormData] = useState({ company: '', email: '', message: '' });
  
  // Central state: track which card is showing its concept
  const [activeConceptId, setActiveConceptId] = useState<string | null>(null);
  
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      cardsRef.current.forEach((element, index) => {
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.8) {
            setVisibleCards(prev => {
              const newSet = new Set(prev);
              newSet.add(index);
              return newSet;
            });
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Centralized WhatsApp function
  const openWhatsApp = () => {
    const phone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || siteConfig.contact.whatsapp;
    const message = encodeURIComponent('¡Hola! Me gustaría obtener más información sobre los servicios de EDM Industrial Security.');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  // Handle form submission
  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  
    if (!formData.company || !formData.email || !formData.message) {
      alert('Por favor completa todos los campos');
      return;
    }
  
    try {
      const res = await fetch('/api/form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
  
      if (!res.ok) {
        throw new Error('Error al enviar el formulario');
      }
  
      alert('Solicitud enviada correctamente');
      setFormData({ company: '', email: '', message: '' });
    } catch (error) {
      alert('No se pudo enviar la solicitud. Intenta nuevamente.');
    }
  };

  // Toggle concept on/off for a specific card
  const toggleConcept = (id: string) => {
    setActiveConceptId(activeConceptId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Fixed Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/50' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-2xl font-black">{siteConfig.name}</div>
          <button
            onClick={openWhatsApp}
            className="px-6 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:bg-accent hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
          >
            Contactar
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-gradient-shift" />
          <div className="absolute bottom-20 right-0 w-80 h-80 bg-accent/15 rounded-full blur-3xl animate-gradient-shift" style={{ animationDelay: '-3s' }} />
        </div>

        <div className="text-center">
          {/* Animated Badge */}
          <div className="inline-block mb-8 animate-float-in-up">
            <div className="px-4 py-2 bg-secondary/60 backdrop-blur-md border border-primary/40 rounded-full text-sm font-semibold text-primary hover:border-primary/80 transition-all cursor-pointer hover:scale-105">
              {siteConfig.hero.badge}
            </div>
          </div>

          {/* Progressive Animated Headline */}
          <div className="space-y-4 mb-8">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight text-balance">
              <span className="block animate-float-in-up">{siteConfig.hero.headline[0]}</span>
              <span className="block animate-float-in-up" style={{ animationDelay: '0.2s' }}>
                <span className="bg-gradient-to-r from-primary via-accent to-primary text-transparent bg-clip-text animate-gradient-shift">
                  {siteConfig.hero.headline[1]}
                </span>
              </span>
              <span className="block text-foreground animate-float-in-up" style={{ animationDelay: '0.4s' }}>
                {siteConfig.hero.headline[2]}
              </span>
            </h1>
          </div>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed animate-float-in-up" style={{ animationDelay: '0.6s' }}>
            {siteConfig.hero.subheading}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-float-in-up" style={{ animationDelay: '0.8s' }}>
            <button
              onClick={openWhatsApp}
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-primary/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group animate-pulse-glow"
            >
              <Phone className="w-5 h-5" />
              {siteConfig.hero.ctaPrimary}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-secondary/60 backdrop-blur-md border-2 border-primary/30 text-foreground rounded-full font-semibold text-lg hover:border-primary/80 hover:bg-secondary/80 transition-all duration-300 hover:scale-105"
            >
              {siteConfig.hero.ctaSecondary}
            </button>
          </div>
        </div>
      </section>

      {/* Services - Asymmetric Grid Layout */}
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        <div className="absolute -inset-20 -z-10">
          <div className="absolute top-20 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <h2 className="text-5xl md:text-6xl font-black text-center mb-4 text-balance">
          {siteConfig.services.title}
          <br />
          <span className="bg-gradient-to-r from-primary via-accent to-primary text-transparent bg-clip-text">
            {siteConfig.services.subtitle}
          </span>
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-20 text-lg">
          {siteConfig.services.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-max">
          {/* Large Featured Card */}
          <div 
            ref={(el) => { cardsRef.current[0] = el; }}
            className={`md:col-span-2 md:row-span-2 transition-all duration-500 ${
              visibleCards.has(0) ? 'animate-float-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative h-80 group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent/20 to-primary/10 rounded-3xl backdrop-blur-xl border border-primary/30 p-8 hover:border-primary/60 transition-all overflow-hidden">
                <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/40 rounded-full blur-3xl group-hover:blur-2xl transition-all" />
                
                <div className="relative z-10 h-full flex flex-col justify-between">
                  {/* CONTENT SWAP: Show concept or original content */}
                  {activeConceptId === 'featured' ? (
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        <h3 className="text-2xl font-black mb-4">{siteConfig.services.featured.title}</h3>
                        <p className="text-muted-foreground text-base leading-relaxed">{siteConfig.services.featured.concept}</p>
                      </div>
                      <button
                        onClick={() => toggleConcept('featured')}
                        className="text-primary font-bold flex items-center gap-2 transition-all text-base mt-4"
                      >
                        <X className="w-4 h-4" />
                        Volver
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="text-left">
                        <Flame className="w-14 h-14 text-primary mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all" />
                        <h3 className="text-4xl font-black mb-3">{siteConfig.services.featured.title}</h3>
                        <p className="text-muted-foreground text-lg">{siteConfig.services.featured.description}</p>
                      </div>
                      <button
                        onClick={() => toggleConcept('featured')}
                        className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all text-lg"
                      >
                        {siteConfig.services.featured.cta} <ArrowRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Vertical Stack Cards - Primeros Auxilios & Control de Fuego */}
          {siteConfig.services.items.slice(0, 2).map((item, idx) => {
            const IconComponent = { Shield, Zap, Users, Award, Flame, Phone }[item.icon] || Shield;
            const cardId = `service-${idx}`;

            return (
              <div 
                key={idx}
                ref={(el) => { cardsRef.current[1 + idx] = el; }}
                className={`group transition-all duration-500 ${
                  visibleCards.has(1 + idx) ? 'animate-float-in-up' : 'opacity-0 translate-y-10'
                }`}
                style={{ animationDelay: `${0.1 + idx * 0.1}s` }}
              >
                <div className="relative h-40 bg-gradient-to-br from-secondary/50 to-secondary/10 rounded-3xl backdrop-blur-md border border-border/50 p-6 hover:border-primary/60 transition-all overflow-hidden group/card">
                  <div className="absolute -inset-20 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover/card:opacity-100 transition-opacity blur-2xl" />
                  
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    {/* CONTENT SWAP */}
                    {activeConceptId === cardId ? (
                      <div className="flex flex-col h-full justify-between">
                        <div>
                          <h3 className="font-bold text-base mb-2">{item.title}</h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">{item.concept}</p>
                        </div>
                        <button
                          onClick={() => toggleConcept(cardId)}
                          className="text-primary font-bold flex items-center gap-1 transition-all text-xs mt-2"
                        >
                          <X className="w-3 h-3" />
                          Volver
                        </button>
                      </div>
                    ) : (
                      <>
                        <IconComponent className="w-10 h-10 text-primary group-hover/card:scale-125 transition-transform" />
                        <h3 className="font-bold text-lg">{item.title}</h3>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Second Row Cards - Evacuación, MATPEL, Trabajos en Altura */}
          {siteConfig.services.items.slice(2).map((item, idx) => {
            const IconComponent = { Shield, Zap, Users, Award, Flame, Phone }[item.icon] || Shield;
            const cardId = `service-${2 + idx}`;

            return (
              <div 
                key={2 + idx}
                ref={(el) => { cardsRef.current[3 + idx] = el; }}
                className={`group transition-all duration-500 ${
                  visibleCards.has(3 + idx) ? 'animate-float-in-up' : 'opacity-0 translate-y-10'
                }`}
                style={{ animationDelay: `${0.3 + idx * 0.1}s` }}
              >
                <div className="relative h-40 bg-gradient-to-br from-accent/30 to-accent/5 rounded-3xl backdrop-blur-md border border-border/50 p-6 hover:border-accent/60 transition-all overflow-hidden group/card">
                  <div className="absolute -inset-20 bg-gradient-to-r from-accent/0 via-accent/20 to-accent/0 opacity-0 group-hover/card:opacity-100 transition-opacity blur-2xl" />
                  
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    {/* CONTENT SWAP */}
                    {activeConceptId === cardId ? (
                      <div className="flex flex-col h-full justify-between">
                        <div>
                          <h3 className="font-bold text-base mb-2">{item.title}</h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">{item.concept}</p>
                        </div>
                        <button
                          onClick={() => toggleConcept(cardId)}
                          className="text-accent font-bold flex items-center gap-1 transition-all text-xs mt-2"
                        >
                          <X className="w-3 h-3" />
                          Volver
                        </button>
                      </div>
                    ) : (
                      <>
                        <IconComponent className="w-10 h-10 text-accent group-hover/card:scale-125 transition-transform" />
                        <h3 className="font-bold text-lg">{item.title}</h3>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Training Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        <div className="absolute -inset-20 -z-10">
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="animate-float-in-left">
            <h2 className="text-5xl md:text-6xl font-black mb-6 text-balance">
              {siteConfig.training.title}
              <br />
              <span className="bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
                {siteConfig.training.subtitle}
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed max-w-lg">
              {siteConfig.training.description}
            </p>

            <div className="space-y-3 mb-12">
              {siteConfig.training.courses.map((course, idx) => (
                <div key={idx} className={`flex items-start gap-3 animate-float-in-up ${idx === 0 ? 'stagger-1' : idx === 1 ? 'stagger-2' : idx === 2 ? 'stagger-3' : idx === 3 ? 'stagger-4' : idx === 4 ? 'stagger-5' : 'stagger-6'}`}>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="font-semibold text-lg">{course}</span>
                </div>
              ))}
            </div>

            <button
              onClick={openWhatsApp}
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-primary/50 hover:scale-105 transition-all duration-300 flex items-center gap-2 group"
            >
              {siteConfig.training.ctaPrimary}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Certification Showcase */}
          <div className="relative">
            <div className="space-y-6">
              {siteConfig.training.stats.map((stat, idx) => {
                const statId = `stat-${idx}`;
                return (
                  <div
                    key={idx}
                    ref={(el) => { cardsRef.current[6 + idx] = el; }}
                    className={`relative p-8 bg-gradient-to-r ${stat.color}/20 backdrop-blur-md border border-primary/30 rounded-3xl hover:border-primary/60 transition-all hover:scale-105 hover:shadow-xl cursor-pointer group animate-scale-in ${
                      visibleCards.has(6 + idx) ? 'animate-scale-in' : 'opacity-0 scale-95'
                    }`}
                    style={{ animationDelay: `${idx * 0.2}s` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity" />
                    <div className="relative z-10">
                      {/* CONTENT SWAP */}
                      {activeConceptId === statId ? (
                        <div className="flex flex-col gap-3">
                          <p className="text-muted-foreground leading-relaxed">{stat.concept}</p>
                          <button
                            onClick={() => toggleConcept(statId)}
                            className="text-primary font-bold flex items-center gap-2 transition-all text-sm"
                          >
                            <X className="w-4 h-4" />
                            Volver
                          </button>
                        </div>
                      ) : (
                        <div
                          onClick={() => toggleConcept(statId)}
                          className="text-center cursor-pointer"
                        >
                          <h3 className="text-4xl font-black text-primary mb-2">{stat.number}</h3>
                          <p className="text-muted-foreground font-semibold">{stat.label}</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-4 text-balance">
          {siteConfig.specialties.title}
          <br />
          <span className="bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
            {siteConfig.specialties.subtitle}
          </span>
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-20 text-lg">
          {siteConfig.specialties.description}
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {siteConfig.specialties.items.map((service, idx) => {
            const specialtyId = `specialty-${idx}`;
            return (
              <div
                key={idx}
                ref={(el) => { cardsRef.current[9 + idx] = el; }}
                className={`group relative p-8 bg-gradient-to-br from-secondary/40 to-secondary/10 border border-border/50 rounded-3xl hover:border-primary/60 transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 cursor-pointer overflow-hidden ${
                  visibleCards.has(9 + idx) ? 'animate-float-in-up' : 'opacity-0 translate-y-10'
                }`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                <div className="relative z-10">
                  {/* CONTENT SWAP */}
                  {activeConceptId === specialtyId ? (
                    <div className="flex flex-col gap-4">
                      <p className="text-muted-foreground leading-relaxed">{service.concept}</p>
                      <button
                        onClick={() => toggleConcept(specialtyId)}
                        className="text-primary font-bold flex items-center gap-2 transition-all"
                      >
                        <X className="w-4 h-4" />
                        Volver
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="text-5xl mb-6 group-hover:scale-125 group-hover:rotate-12 transition-all">{service.emoji}</div>
                      <h3 className="text-2xl font-black mb-4">{service.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                      <button
                        onClick={() => toggleConcept(specialtyId)}
                        className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all text-lg"
                      >
                        {service.ctaConcept} <ArrowRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10 animate-float-in-up">
          <h2 className="text-6xl md:text-7xl font-black mb-8 text-balance">
            <span className="bg-gradient-to-r from-primary via-accent to-primary text-transparent bg-clip-text">
              {siteConfig.cta.headline}
            </span>
          </h2>
          <p className="text-xl text-muted-foreground mb-14 max-w-3xl mx-auto leading-relaxed">
            {siteConfig.cta.subheading}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={openWhatsApp}
              className="px-10 py-5 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-primary/60 hover:scale-110 transition-all duration-300 flex items-center justify-center gap-3 group animate-pulse-glow"
            >
              <Phone className="w-6 h-6" />
              {siteConfig.cta.ctaPrimary}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-10 py-5 bg-secondary/60 backdrop-blur-md border-2 border-primary/40 text-foreground rounded-full text-lg font-bold hover:border-primary/80 hover:bg-secondary/80 transition-all duration-300 hover:scale-105"
            >
              {siteConfig.cta.ctaSecondary}
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-4 text-balance">
          {siteConfig.contactSection.title} <span className="bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">{siteConfig.contactSection.subtitle}</span>
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16 text-lg">
          {siteConfig.contactSection.subheading}
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {siteConfig.contactSection.contacts.map((contact, i) => {
            const IconComponent = { Phone, Mail, MapPin }[contact.icon] || Phone;

            return (
              <div
                key={i}
                ref={(el) => { cardsRef.current[13 + i] = el; }}
                className={`group transition-all duration-500 ${
                  visibleCards.has(13 + i) ? 'animate-float-in-up' : 'opacity-0 translate-y-10'
                }`}
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                <div className="p-8 bg-gradient-to-br from-secondary/40 to-secondary/10 border border-border/50 rounded-3xl hover:border-primary/60 transition-all hover:shadow-xl hover:scale-105">
                  <IconComponent className="w-10 h-10 text-primary mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all" />
                  <h3 className="font-bold text-xl mb-2">{contact.title}</h3>
                  <p className="text-muted-foreground text-lg">{contact.content}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
          <div className="p-8 md:p-12 bg-gradient-to-br from-primary/15 to-accent/10 backdrop-blur-md border border-primary/40 rounded-3xl animate-float-in-up">
            <h3 className="text-3xl font-black mb-8">{siteConfig.contactSection.form.title}</h3>
            <form className="space-y-6" onSubmit={handleFormSubmit}>
              <input
                type="text"
                placeholder={siteConfig.contactSection.form.company_placeholder}
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-6 py-4 bg-background border-2 border-border rounded-2xl focus:border-primary focus:outline-none transition-all text-lg placeholder:text-muted-foreground"
              />
              <input
                type="email"
                placeholder={siteConfig.contactSection.form.email_placeholder}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-6 py-4 bg-background border-2 border-border rounded-2xl focus:border-primary focus:outline-none transition-all text-lg placeholder:text-muted-foreground"
              />
              <textarea
                placeholder={siteConfig.contactSection.form.message_placeholder}
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-6 py-4 bg-background border-2 border-border rounded-2xl focus:border-primary focus:outline-none transition-all text-lg placeholder:text-muted-foreground resize-none"
              />
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-primary/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                {siteConfig.contactSection.form.submit}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/20 to-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-bold text-lg mb-4">{siteConfig.name}</h3>
              <p className="text-muted-foreground">{siteConfig.footer.company_description}</p>
            </div>
            {siteConfig.footer.sections.map((col, idx) => (
              <div key={idx}>
                <h4 className="font-bold mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.items.map((item, i) => (
                    <li key={i}><Link
                    href={footerLinks[item] || '/'}
                    className="text-muted-foreground hover:text-primary transition"
                  >
                    {item}
                  </Link> </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border/50 pt-8 text-center text-muted-foreground">
            <p>{siteConfig.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
