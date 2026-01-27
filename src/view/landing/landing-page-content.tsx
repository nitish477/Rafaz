"use client";


import { useMemo, useState, useEffect } from "react";
import LeadForm from "@/src/components/common/LeadForm";
import { Shield, Award, Users, CheckCircle, Star, Building2, MapPin, Home, TrendingUp, Phone, Mail, Clock, Globe, Heart, Zap, Target, Handshake, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// Enhanced animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.7,
      ease: [0.6, -0.05, 0.01, 0.99]
    } 
  }
};

const fadeInScale = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.6,
      ease: "easeOut"
    } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

export default function LandingPageContent() {

  // Enhanced trust indicators with more details
  const trustIndicators = useMemo(() => [
    {
      icon: Shield,
      title: "Licensed & Certified",
      description: "Fully licensed real estate agency in Dubai, UAE with RERA certification",
      color: "from-blue-500 to-blue-600",
      stat: "100%"
    },
    {
      icon: Award,
      title: "Award-Winning Service",
      description: "Recognized for excellence in luxury real estate by industry leaders",
      color: "from-amber-500 to-amber-600",
      stat: "5+ Awards"
    },
    {
      icon: Users,
      title: "500+ Happy Clients",
      description: "Trusted by hundreds of satisfied property buyers and investors",
      color: "from-green-500 to-green-600",
      stat: "500+"
    },
    {
      icon: CheckCircle,
      title: "100% Transparent",
      description: "No hidden fees, clear pricing, honest advice throughout your journey",
      color: "from-purple-500 to-purple-600",
      stat: "100%"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock assistance for all your real estate needs",
      color: "from-indigo-500 to-indigo-600",
      stat: "24/7"
    },
    {
      icon: Globe,
      title: "International Reach",
      description: "Serving clients from around the world with multilingual support",
      color: "from-teal-500 to-teal-600",
      stat: "50+"
    },
    {
      icon: Target,
      title: "Precision Matching",
      description: "AI-powered property matching to find your perfect home or investment",
      color: "from-rose-500 to-rose-600",
      stat: "98%"
    },
    {
      icon: Handshake,
      title: "Trusted Partnerships",
      description: "Exclusive partnerships with Dubai's top developers and builders",
      color: "from-orange-500 to-orange-600",
      stat: "50+"
    }
  ], []);

  // Enhanced testimonials with more details
  const testimonials = useMemo(() => [
    {
      name: "Ahmed Al Maktoum",
      location: "Dubai Marina",
      rating: 5,
      text: "Rafaz Properties helped me find my dream apartment in Dubai Marina. Their team was professional, knowledgeable, and made the entire process seamless. I couldn't be happier with my investment!",
      property: "2BR Apartment",
      image: "/placeholder-user.jpg",
      date: "2 months ago"
    },
    {
      name: "Sarah Johnson",
      location: "Downtown Dubai",
      rating: 5,
      text: "Excellent service from start to finish. They understood exactly what I was looking for and found the perfect property within my budget. The attention to detail was outstanding.",
      property: "3BR Penthouse",
      image: "/placeholder-user.jpg",
      date: "1 month ago"
    },
    {
      name: "Mohammed Hassan",
      location: "Palm Jumeirah",
      rating: 5,
      text: "The best real estate experience I've had in Dubai. Professional, trustworthy, and always available to answer questions. They made buying my villa effortless.",
      property: "4BR Villa",
      image: "/placeholder-user.jpg",
      date: "3 weeks ago"
    },
    {
      name: "Emma Thompson",
      location: "Business Bay",
      rating: 5,
      text: "Outstanding service! The team went above and beyond to ensure I found the perfect investment property. Their market knowledge is impressive.",
      property: "1BR Apartment",
      image: "/placeholder-user.jpg",
      date: "2 weeks ago"
    },
    {
      name: "David Chen",
      location: "JLT",
      rating: 5,
      text: "Professional, efficient, and results-driven. Rafaz Properties helped me secure an amazing off-plan property with excellent ROI potential.",
      property: "2BR Off-Plan",
      image: "/placeholder-user.jpg",
      date: "1 week ago"
    },
    {
      name: "Fatima Al Zahra",
      location: "Dubai Hills Estate",
      rating: 5,
      text: "Exceptional service throughout. The team's expertise in luxury properties is unmatched. Highly recommend for anyone looking to invest in Dubai.",
      property: "5BR Villa",
      image: "/placeholder-user.jpg",
      date: "5 days ago"
    }
  ], []);

  // Enhanced services with more details
  const services = useMemo(() => [
    {
      icon: Home,
      title: "Property Sales",
      description: "Find your perfect home or investment property in Dubai's most prestigious locations",
      features: ["Luxury Apartments", "Exclusive Villas", "Premium Penthouses"],
      color: "from-[#dbbb90] to-[#C2A17B]"
    },
    {
      icon: Building2,
      title: "Off-Plan Projects",
      description: "Invest in Dubai's latest developments with exclusive access to pre-launch projects",
      features: ["Flexible Payment Plans", "High ROI Potential", "Developer Partnerships"],
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: TrendingUp,
      title: "Property Investment",
      description: "Expert guidance on property investment opportunities with high ROI potential",
      features: ["Market Analysis", "ROI Calculations", "Portfolio Management"],
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: MapPin,
      title: "Prime Locations",
      description: "Properties in Dubai Marina, Downtown Dubai, Palm Jumeirah, and Business Bay",
      features: ["Waterfront Properties", "City Center", "Exclusive Communities"],
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: Briefcase,
      title: "Property Management",
      description: "Comprehensive property management services for landlords and investors",
      features: ["Tenant Management", "Maintenance", "Rent Collection"],
      color: "from-orange-500 to-red-600"
    },
    {
      icon: Zap,
      title: "Quick Transactions",
      description: "Fast-track your property purchase with our streamlined process",
      features: ["24-Hour Response", "Express Service", "Priority Support"],
      color: "from-cyan-500 to-blue-600"
    }
  ], []);

  // Stats data
  const stats = useMemo(() => [
    { value: "500+", label: "Happy Clients", icon: Users },
    { value: "1000+", label: "Properties Sold", icon: Home },
    { value: "AED 2B+", label: "Total Sales Volume", icon: TrendingUp },
    // { value: "10+", label: "Years Experience", icon: Award }
  ], []);

  const [isMobile, setIsMobile] = useState(false);

  // Check if device is mobile for video optimization
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Form */}
      <section className="relative pt-24 sm:pt-20 md:pt-24 lg:pt-28 pb-8 sm:pb-12 md:pb-16 lg:pb-20 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden luxury-bg">
        
        {/* Bright Background Effects - Reduced opacity for cleaner look */}
        <div className="absolute inset-0 luxury-bg-pattern opacity-10"></div>
      
        {/* Bright Animated Background Elements - Increased opacity for brightness */}
        <div className="absolute top-10 left-10 w-32 h-32 luxury-bg-radial rounded-full animate-luxuryFloat opacity-50 blur-xl"></div>
        <div className="absolute top-20 right-20 w-24 h-24 luxury-bg-gold rounded-full animate-luxuryBreathe opacity-40 blur-lg"></div>
        <div className="absolute bottom-20 left-20 w-28 h-28 luxury-bg-bronze rounded-full animate-luxuryPulse opacity-45 blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-36 h-36 luxury-bg-radial rounded-full animate-luxuryFloat opacity-40 blur-2xl"></div>

        {/* Hero Video Background - Mobile Optimized */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster="/images/building.jpg"
            preload={isMobile ? "none" : "auto"}
            loading="lazy"
            style={{
              // Brighten the video for a lighter, more vibrant look
              filter: "brightness(1.2) contrast(1.1) saturate(1.1)"
            }}
          >
            <source src="/herooo.mp4" type="video/mp4" />
            {/* Fallback for browsers that don't support video */}
            <div 
              className="w-full h-full bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: "url('/images/building.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "brightness(1.2) contrast(1.1)"
              }}
            />
          </video>
        </div>

        {/* Bright Gradient Overlays - Reduced darkness for brighter appearance */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 z-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D4AF37]/10 to-transparent z-16" />
        
        {/* Light vignette for subtle edge darkening only */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/15 z-17" />
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Left Side - Form */}
            <motion.div 
              className="order-2 lg:order-1"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 border border-gray-100 hover:shadow-3xl transition-all duration-500 relative overflow-hidden group">
                {/* Decorative gradient overlay */}
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-[#dbbb90]/20 to-transparent rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                
                <div className="mb-4 sm:mb-6 text-center relative z-10">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-gray-900 mb-2 sm:mb-3">
                      Get Started Today
                    </h1>
                    <p className="text-gray-600 font-serif text-xs sm:text-sm md:text-base leading-relaxed px-2 sm:px-0">
                      Fill out the form below and our expert team will contact you within 24 hours
                    </p>
                  </motion.div>
                </div>
                <div className="relative z-10">
                  <LeadForm
                    source="Landing Page"
                    title=""
                    subtitle=""
                    showPropertyType={true}
                    showBudget={true}
                    showLocation={true}
                    compact={false}
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Side - Hero Content */}
            <motion.div 
              className="order-1 lg:order-2 text-center lg:text-left"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
            >
              <div className="mb-4 sm:mb-6">
                <motion.div 
                  className="flex justify-center lg:justify-start mb-4 sm:mb-5 md:mb-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="text-sm sm:text-base md:text-lg font-serif font-medium uppercase tracking-widest sm:tracking-wider text-[#dbbb90] bg-[#dbbb90]/15 px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5 rounded-full inline-block border-2 border-[#dbbb90]/30 hover:bg-[#dbbb90]/25 hover:border-[#dbbb90]/50 transition-all duration-300 whitespace-nowrap text-center shadow-sm hover:shadow-md">
                    Dubai's #1 Luxury Real Estate
                  </span>
                </motion.div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-light text-gray-900 mb-3 sm:mb-4 md:mb-6 leading-tight px-2 sm:px-0">
                  Your Trusted Partner in
                  <span className="block text-[#dbbb90] font-normal mt-1 sm:mt-2 bg-gradient-to-r from-[#dbbb90] to-[#C2A17B] bg-clip-text text-transparent">
                    Dubai Real Estate
                  </span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white font-serif leading-relaxed mb-4 sm:mb-6 md:mb-8 max-w-xl mx-auto lg:mx-0 px-2 sm:px-0">
                  Discover premium properties in Dubai's most prestigious locations. 
                  With years of experience and a commitment to excellence, we help you 
                  find your perfect home or investment opportunity.
                </p>
              </div>

              {/* Enhanced Quick Stats */}
              <motion.div 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-4 sm:mb-6 md:mb-8"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {stats.map((stat, index) => {
                  const Icon = stat.icon;

                  // Define target link for each card
                  const href =
                    stat.label === "Happy Clients"
                      ? "#testimonials"
                      : stat.label === "Properties Sold"
                      ? "/properties"
                      : "/off-plan-projects-in-dubai";

                  return (
                    <Link key={index} href={href} className="block">
                      <motion.div 
                        className="bg-white rounded-2xl p-5 sm:p-6 md:p-7 shadow-xl border border-gray-100/50 hover:shadow-2xl hover:border-[#dbbb90]/40 transition-all duration-500 group cursor-pointer relative overflow-hidden h-full"
                        variants={fadeInScale}
                        whileHover={{ y: -8, scale: 1.03 }}
                      >
                        {/* Decorative gradient overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#dbbb90]/8 via-[#dbbb90]/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        {/* Subtle corner accent */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#dbbb90]/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        <div className="relative z-10 flex flex-col items-center text-center h-full justify-between">
                          <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-[#dbbb90]/15 via-[#dbbb90]/10 to-[#dbbb90]/5 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#dbbb90] group-hover:via-[#C2A17B] group-hover:to-[#dbbb90] transition-all duration-500 mb-4 sm:mb-5 shadow-lg group-hover:shadow-xl group-hover:scale-110">
                            <Icon className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-[#dbbb90] group-hover:text-white transition-all duration-500" />
                          </div>
                          <div className="w-full flex-1 flex flex-col justify-center">
                            <div className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#dbbb90] mb-2 sm:mb-3 group-hover:scale-105 transition-transform duration-300 leading-tight">
                              {stat.value}
                            </div>
                            <div className="text-sm sm:text-base md:text-lg text-gray-700 font-serif font-medium tracking-wide">
                              {stat.label}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  );
                })}
              </motion.div>

              {/* Enhanced Contact Info */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4">
                <motion.a
                  href="tel:+971547399300"
                  className="flex items-center gap-2 sm:gap-3 text-gray-700 hover:text-[#dbbb90] transition-all duration-300 font-serif group bg-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl shadow-md hover:shadow-lg border border-gray-100 hover:border-[#dbbb90]/30"
                  aria-label="Call us at +971 54 739 9300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#dbbb90]/10 flex items-center justify-center group-hover:bg-[#dbbb90] transition-colors flex-shrink-0">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#dbbb90] group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-xs sm:text-sm md:text-base font-medium truncate">+971 54 739 9300</span>
                </motion.a>
                <motion.a
                  href="mailto:info@rafazproperties.com"
                  className="flex items-center gap-2 sm:gap-3 text-gray-700 hover:text-[#dbbb90] transition-all duration-300 font-serif group bg-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl shadow-md hover:shadow-lg border border-gray-100 hover:border-[#dbbb90]/30"
                  aria-label="Email us at info@rafazproperties.com"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#dbbb90]/10 flex items-center justify-center group-hover:bg-[#dbbb90] transition-colors flex-shrink-0">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#dbbb90] group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-xs sm:text-sm md:text-base font-medium break-all min-w-0">info@rafazproperties.com</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Trust Indicators Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-white via-[#F8F6F0]/30 to-white px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-0 w-72 h-72 bg-[#dbbb90]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-[#dbbb90]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div 
            className="text-center mb-8 sm:mb-12 md:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-xs sm:text-sm font-serif uppercase tracking-wider text-[#dbbb90] mb-3 sm:mb-4 inline-block">
                Trust & Excellence
              </span>
            </motion.div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-light text-gray-900 mb-3 sm:mb-4 md:mb-6 px-2 sm:px-0">
              Why Clients Trust Rafaz Properties
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 font-serif max-w-3xl mx-auto leading-relaxed px-4 sm:px-6 md:px-0">
              We are committed to providing exceptional service and building lasting relationships with our clients. 
              Our track record speaks for itself.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {trustIndicators.map((indicator, index) => {
              const Icon = indicator.icon;
              return (
                <motion.div 
                  key={index} 
                  variants={fadeInUp}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group"
                >
                  <Card className="border border-gray-200 hover:border-[#dbbb90] transition-all duration-500 hover:shadow-2xl h-full relative overflow-hidden bg-white">
                    {/* Gradient overlay on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${indicator.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                    
                    <CardContent className="p-4 sm:p-6 md:p-8 text-center h-full flex flex-col relative z-10">
                      <div className={`w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto mb-3 sm:mb-4 rounded-xl sm:rounded-2xl bg-gradient-to-br ${indicator.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                        <Icon className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" />
                      </div>
                      <div className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-[#dbbb90] mb-1 sm:mb-2 group-hover:scale-110 transition-transform duration-300">
                        {indicator.stat}
                      </div>
                      <h3 className="text-base sm:text-lg md:text-xl font-serif font-semibold text-gray-900 mb-2 sm:mb-3 group-hover:text-[#dbbb90] transition-colors duration-300">
                        {indicator.title}
                      </h3>
                      <p className="text-gray-600 font-serif text-xs sm:text-sm md:text-base leading-relaxed flex-grow">
                        {indicator.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Enhanced About Company Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-[#F8F6F0] via-white to-[#F8F6F0] px-4 sm:px-6 md:px-8 lg:px-12 relative">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <div className="mb-6">
                <motion.span 
                  className="text-xs sm:text-sm font-serif uppercase tracking-wider text-[#dbbb90] inline-block mb-3 sm:mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  About Us
                </motion.span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-light text-gray-900 mt-2 sm:mt-3 md:mt-4 mb-3 sm:mb-4 md:mb-6 leading-tight">
                  Rafaz Properties
                  <span className="block text-[#dbbb90] font-normal mt-1 sm:mt-2">Your Real Estate Partner</span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-gray-700 font-serif leading-relaxed mb-3 sm:mb-4 md:mb-6">
                  Rafaz Properties is a premier real estate agency based in Dubai, UAE, specializing 
                  in luxury properties and exceptional service. With our deep knowledge of the Dubai 
                  real estate market, we connect discerning clients with exceptional properties in 
                  the most prestigious locations.
                </p>
                <p className="text-sm sm:text-base md:text-lg text-gray-700 font-serif leading-relaxed mb-4 sm:mb-6 md:mb-8">
                  Our team of experienced professionals is dedicated to understanding your unique 
                  needs and providing personalized solutions. Whether you're looking to buy, sell, 
                  or invest, we're here to guide you every step of the way with transparency, 
                  integrity, and excellence.
                </p>
                
                {/* Enhanced Company Info Card */}
                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-xl border border-gray-100 mb-4 sm:mb-6 hover:shadow-2xl transition-all duration-500 group">
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-[#dbbb90]/10 flex items-center justify-center group-hover:bg-[#dbbb90] transition-colors flex-shrink-0">
                      <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#dbbb90] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-serif font-semibold text-gray-900">
                      Company Information
                    </h3>
                  </div>
                  <div className="space-y-3 sm:space-y-4 text-gray-700 font-serif text-xs sm:text-sm md:text-base">
                    <motion.p 
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#F8F6F0] transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <Building2 className="w-5 h-5 text-[#dbbb90] mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">Silver Tower - Business Bay - Dubai - United Arab Emirates</span>
                    </motion.p>
                    <motion.p 
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#F8F6F0] transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <Phone className="w-5 h-5 text-[#dbbb90] flex-shrink-0" />
                      <a href="tel:+971547399300" className="hover:text-[#dbbb90] transition-colors font-medium" aria-label="Call us">
                        +971 54 739 9300
                      </a>
                    </motion.p>
                    <motion.p 
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#F8F6F0] transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <Mail className="w-5 h-5 text-[#dbbb90] flex-shrink-0" />
                      <a href="mailto:info@rafazproperties.com" className="hover:text-[#dbbb90] transition-colors break-all font-medium" aria-label="Email us">
                        info@rafazproperties.com
                      </a>
                    </motion.p>
                  </div>
                </div>

                {/* Key Highlights */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5">
                  {[
                    // { label: "Years Experience", value: "10+" },
                    { label: "Properties Sold", value: "1000+" },
                    { label: "Happy Clients", value: "500+" },
                    { label: "Success Rate", value: "98%" }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 shadow-lg border border-gray-100/50 text-center hover:shadow-xl hover:border-[#dbbb90]/40 transition-all duration-300 group relative overflow-hidden"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -5, scale: 1.02 }}
                    >
                      {/* Decorative gradient overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#dbbb90]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      <div className="relative z-10">
                        <div className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#dbbb90] mb-2 sm:mb-3 group-hover:scale-105 transition-transform duration-300">
                          {item.value}
                        </div>
                        <div className="text-xs sm:text-sm md:text-base text-gray-700 font-serif font-medium tracking-wide">
                          {item.label}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative h-[300px] xs:h-[350px] sm:h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group">
                <Image
                  src="/images/building.jpg"
                  alt="Dubai Real Estate - Rafaz Properties"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Property Information Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#dbbb90]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#dbbb90]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div 
            className="text-center mb-8 sm:mb-12 md:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <motion.span
              className="text-xs sm:text-sm font-serif uppercase tracking-wider text-[#dbbb90] mb-3 sm:mb-4 inline-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Explore Properties
            </motion.span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-light text-gray-900 mb-3 sm:mb-4 md:mb-6 px-2 sm:px-0">
              Dubai's Finest Properties
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 font-serif max-w-3xl mx-auto leading-relaxed px-4 sm:px-6 md:px-0">
              Explore our curated selection of luxury properties in Dubai's most prestigious locations
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {/* Property Types with enhanced design */}
            {[
              {
                title: "Luxury Apartments",
                description: "Stunning apartments in Dubai Marina, Downtown Dubai, and Business Bay with world-class amenities",
                image: "/images/property1.jpeg",
                badge: "Apartments",
                features: ["1-4 Bedrooms", "Premium Locations", "Modern Amenities"],
                gradient: "from-[#dbbb90] to-[#C2A17B]"
              },
              {
                title: "Exclusive Villas",
                description: "Spacious villas in Palm Jumeirah, Dubai Hills Estate, and other prime locations",
                image: "/images/property2.jpeg",
                badge: "Villas",
                features: ["3-7 Bedrooms", "Private Gardens", "Luxury Finishes"],
                gradient: "from-[#C2A17B] to-[#dbbb90]"
              },
              {
                title: "Off-Plan Projects",
                description: "Invest in Dubai's latest developments with exclusive pre-launch access and payment plans",
                image: "/images/property3.jpeg",
                badge: "Off-Plan",
                features: ["Flexible Payment Plans", "High ROI Potential", "Developer Partnerships"],
                gradient: "from-[#dbbb90] to-[#B8941F]"
              }
            ].map((property, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <Card className="border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-500 h-full flex flex-col bg-white">
                  <div className={`relative h-40 xs:h-44 sm:h-48 md:h-56 overflow-hidden group-hover:scale-110 transition-transform duration-700 bg-gradient-to-br ${property.gradient}`}>
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent z-10"></div>
                    <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-20">
                      <span className="bg-white/95 backdrop-blur-sm text-[#dbbb90] text-[10px] xs:text-xs font-serif font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-lg">
                        {property.badge}
                      </span>
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-[#dbbb90]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                  </div>
                  <CardContent className="p-4 sm:p-6 md:p-8 flex-grow flex flex-col">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-serif font-semibold text-gray-900 mb-2 sm:mb-3 group-hover:text-[#dbbb90] transition-colors">
                      {property.title}
                    </h3>
                    <p className="text-gray-600 font-serif text-xs sm:text-sm md:text-base mb-4 sm:mb-6 flex-grow leading-relaxed">
                      {property.description}
                    </p>
                    <ul className="space-y-2 sm:space-y-3">
                      {property.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm md:text-base text-gray-700 font-serif">
                          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#dbbb90]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#dbbb90] transition-colors">
                            <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#dbbb90] group-hover:text-white transition-colors" />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Services Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#dbbb90]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#dbbb90]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div 
            className="text-center mb-8 sm:mb-12 md:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <motion.span
              className="text-xs sm:text-sm font-serif uppercase tracking-wider text-[#dbbb90] mb-3 sm:mb-4 inline-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              What We Offer
            </motion.span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-light text-gray-900 mb-3 sm:mb-4 md:mb-6 px-2 sm:px-0">
              Our Services
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 font-serif max-w-3xl mx-auto leading-relaxed px-4 sm:px-6 md:px-0">
              Comprehensive real estate solutions tailored to your needs, from property sales to investment consulting
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={index} 
                  variants={fadeInUp}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group"
                >
                  <Card className="border border-gray-200 hover:border-[#dbbb90] transition-all duration-500 hover:shadow-2xl h-full relative overflow-hidden bg-white">
                    {/* Gradient background on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                    
                    <CardContent className="p-4 sm:p-6 md:p-8 h-full flex flex-col relative z-10">
                      <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 sm:mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                        <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                      </div>
                      <h3 className="text-lg sm:text-xl md:text-2xl font-serif font-semibold text-gray-900 mb-2 sm:mb-3 group-hover:text-[#dbbb90] transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 font-serif text-xs sm:text-sm md:text-base leading-relaxed mb-3 sm:mb-4 flex-grow">
                        {service.description}
                      </p>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 font-serif">
                            <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#dbbb90] flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Testimonials Section */}
      <section
        id="testimonials"
        className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-[#F8F6F0] via-white to-[#F8F6F0] px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#dbbb90]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#dbbb90]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div 
            className="text-center mb-8 sm:mb-12 md:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <motion.span
              className="text-xs sm:text-sm font-serif uppercase tracking-wider text-[#dbbb90] mb-3 sm:mb-4 inline-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Client Stories
            </motion.span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-light text-gray-900 mb-3 sm:mb-4 md:mb-6 px-2 sm:px-0">
              What Our Clients Say
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 font-serif max-w-3xl mx-auto leading-relaxed px-4 sm:px-6 md:px-0">
              Don't just take our word for it - hear from our satisfied clients who have found their dream properties with us
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <Card className="border border-gray-200 hover:border-[#dbbb90] hover:shadow-2xl transition-all duration-500 h-full bg-white relative overflow-hidden">
                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#dbbb90]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <CardContent className="p-4 sm:p-6 md:p-8 h-full flex flex-col relative z-10">
                    <div className="flex items-center gap-0.5 sm:gap-1 mb-3 sm:mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-[#dbbb90] fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-700 font-serif mb-4 sm:mb-6 leading-relaxed text-xs sm:text-sm md:text-base flex-grow italic">
                      "{testimonial.text}"
                    </p>
                    <div className="border-t border-gray-200 pt-3 sm:pt-4">
                      <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#dbbb90] to-[#C2A17B] flex items-center justify-center text-white font-serif font-semibold text-xs sm:text-sm flex-shrink-0">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-serif font-semibold text-gray-900 text-xs sm:text-sm md:text-base truncate">
                            {testimonial.name}
                          </p>
                          <p className="text-[10px] xs:text-xs sm:text-sm text-gray-500 font-serif">
                            {testimonial.date}
                          </p>
                        </div>
                      </div>
                      <p className="text-[10px] xs:text-xs sm:text-sm text-gray-600 font-serif mt-1 sm:mt-2 truncate">
                        {testimonial.property} • {testimonial.location}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      

      {/* Enhanced Final CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28 bg-gradient-to-br from-[#dbbb90] via-[#C2A17B] to-[#dbbb90] px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden">
        {/* Enhanced decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <motion.div 
          className="container mx-auto max-w-4xl text-center relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Heart className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-white mx-auto mb-4 sm:mb-6 animate-pulse" />
          </motion.div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-light text-white mb-3 sm:mb-4 md:mb-6 leading-tight px-2 sm:px-0">
            Ready to Find Your Dream Property?
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/95 font-serif mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed px-4 sm:px-6 md:px-0">
            Contact us today and let our expert team help you find the perfect property in Dubai. 
            Your dream home is just one call away.
          </p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 justify-center px-4 sm:px-0"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div 
              variants={fadeInUp} 
              className="w-full sm:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                asChild
                className="bg-white text-[#dbbb90] hover:bg-gray-50 font-serif px-6 sm:px-8 md:px-10 py-5 sm:py-6 md:py-7 text-sm sm:text-base md:text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-lg sm:rounded-xl w-full sm:w-auto"
              >
                <a href="tel:+971547399300" aria-label="Call us at +971 54 739 9300" className="flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  Call Us Now
                </a>
              </Button>
            </motion.div>
            <motion.div 
              variants={fadeInUp} 
              className="w-full sm:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                asChild
                className="bg-white text-[#dbbb90] hover:bg-gray-50 font-serif px-6 sm:px-8 md:px-10 py-5 sm:py-6 md:py-7 text-sm sm:text-base md:text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-lg sm:rounded-xl w-full sm:w-auto"
              >
                <a href="mailto:info@rafazproperties.com" aria-label="Email us at info@rafazproperties.com" className="flex items-center justify-center gap-2 text-[#dbbb90]">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#dbbb90]" />
                  Send Email
                </a>
              </Button>
            </motion.div>
          </motion.div>
          
          {/* Trust badges */}
          <motion.div 
            className="mt-8 sm:mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            {[
              { icon: Shield, text: "Licensed & Certified" },
              { icon: Award, text: "Award Winning" },
              { icon: CheckCircle, text: "100% Transparent" }
            ].map((badge, index) => {
              const Icon = badge.icon;
              return (
                <div key={index} className="flex items-center gap-1.5 sm:gap-2 text-white/90">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-xs sm:text-sm font-serif">{badge.text}</span>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
