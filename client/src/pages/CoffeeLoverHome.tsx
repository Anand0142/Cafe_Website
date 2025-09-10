import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'wouter';
import { motion, useScroll, useTransform, useInView, useAnimation, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
// import FloatingBeans from '@/components/FloatingBeans';
// import ParticleBackground from '@/components/ParticleBackground';
import ThreeJSCoffee from '@/components/ThreeJSCoffee';
import MenuCard from '@/components/MenuCard';
import TestimonialCard from '@/components/TestimonialCard';
import StatsCounter from '@/components/StatsCounter';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import {
  Coffee,
  Utensils,
  Sandwich,
  Heart,
  Star,
  Phone,
  Mail,
  MapPin,
  Play,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Smartphone,
  Menu,
  X,
  Code,
  Download,
  ArrowRight,
  Award,
  Users,
  TrendingUp,
  Clock,
  Sparkles,
  Zap,
  Globe,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Pizza,
  CupSoda
} from 'lucide-react';

export default function CoffeeLoverHome() {
  // State for navigating popular dishes modal
  const [dishIndex, setDishIndex] = useState(0);
  // State for Popular Dishes modal
  const [showPopularModal, setShowPopularModal] = useState(false);
  const ORDER_LINKS = {
    zomato: 'https://www.zomato.com',
    swiggy: 'https://www.swiggy.com',
  };
  const [showOrderModal, setShowOrderModal] = useState(false);
  const orderModalRef = useRef<HTMLDivElement>(null);
  const [, navigate] = useLocation();
  const [, location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState<number | null>(null);
  const [currentGalleryImage, setCurrentGalleryImage] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  type CartItem = {
    name: string;
    description: string;
    price: string;
    imageUrl: string;
    quantity: number;
  };

  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const { toast } = useToast();
  const heroRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();

  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const heroY = useTransform(scrollYProgress, [0, 0.5], ['0%', '50%']);
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);

  const galleryImages = [
    "https://res.cloudinary.com/dy30cw1k4/image/upload/v1757349625/seating2_oxryxw.jpg",
    "https://res.cloudinary.com/dy30cw1k4/image/upload/v1757349294/noodles_qsvlny.jpg",
    "https://res.cloudinary.com/dy30cw1k4/image/upload/v1757349373/main_photo_sy6vmu.jpg",
    "https://res.cloudinary.com/dy30cw1k4/image/upload/v1757349625/seating2_oxryxw.jpg",
    "https://res.cloudinary.com/dy30cw1k4/image/upload/v1757357570/peoples_lgazrv.jpg"
  ];

  const stats = [
    { icon: Users, number: 500, label: "Happy Customers", suffix: "+" },
    { icon: Coffee, number: 1500, label: "Cups Served", suffix: "+" },
    { icon: Clock, number: 3, label: "Years of Experience", suffix: "+" },
    { icon: Award, number: 10, label: "Team Members", suffix: "+" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
      // Check if hero section is in view
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        // If the bottom of hero is above nav, it's out of view
        setIsHeroInView(rect.bottom > 80);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const galleryInterval = setInterval(() => {
      setCurrentGalleryImage((prev) => (prev + 1) % galleryImages.length);
    }, 3000);

    return () => clearInterval(galleryInterval);
  }, [galleryImages.length]);

  const isStatsInView = useInView(statsRef, { once: true, amount: 0.3 });

  useEffect(() => {
    if (isStatsInView) {
      controls.start("visible");
    }
  }, [isStatsInView, controls]);

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await apiRequest('POST', '/api/newsletter', { email });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setNewsletterEmail('');
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      newsletterMutation.mutate(newsletterEmail);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const menuItems = [
    {
      name: "Vada Pav",
      description: "Spicy potato fritter in a soft bun, Mumbai's favorite street snack",
      price: "₹30",
      imageUrl: "https://res.cloudinary.com/dy30cw1k4/image/upload/v1757353176/vada_pai_imhybk.webp"
    },
    {
      name: "Peri Peri Fries",
      description: "Crispy golden fries tossed in zesty peri peri spices and Hot!",
      price: "₹80",
      imageUrl: "https://res.cloudinary.com/dy30cw1k4/image/upload/v1757349561/peri_peris_fs5q1c.webp"
    },
    {
      name: "Spring Rolls",
      description: "Crispy rolls stuffed with fresh veggies and served with sauce.",
      price: "₹60",
      imageUrl: "https://res.cloudinary.com/dy30cw1k4/image/upload/v1757349713/spring_roll_irx0xk.jpg"
    },
    {
      name: "Sandwich",
      description: "Grilled sandwich filled with melted cheese and fresh veggies.",
      price: "₹50",
      imageUrl: "https://res.cloudinary.com/dy30cw1k4/image/upload/v1757354283/sadwich_tpb31z.jpg"
    },
    {
      name: "Noodles",
      description: "Stir-fried noodles tossed with vegetables and savory sauces.",
      price: "₹70",
      imageUrl: "https://res.cloudinary.com/dy30cw1k4/image/upload/v1757349294/noodles_qsvlny.jpg"
    },
    {
      name: "Manchurian",
      description: "Crispy vegetable balls in a spicy Indo-Chinese sauce.",
      price: "₹90",
      imageUrl: "https://res.cloudinary.com/dy30cw1k4/image/upload/v1757354366/manuchuriya_v3uqtm.jpg"
    }
  ];

  const testimonials = [
    {
      name: "Sabir Ali",
      review: "The coffee here is absolutely amazing! The baristas know exactly how to craft the perfect cup. It's become my daily ritual and I couldn't be happier with the quality and service.",
      rating: 5,
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Dipankar Kumar",
      review: "As a developer, this place has become my second office. Great WiFi, amazing coffee, and the perfect atmosphere for coding. The mobile app makes ordering so convenient!",
      rating: 5,
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Satya Narayan",
      review: "The premium blend is exceptional! You can taste the quality in every sip. The staff is knowledgeable and always recommends the perfect drink for my mood.",
      rating: 5,
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    },
    {
      name: "Dilshad",
      review: "The ambiance is perfect for meetings and the coffee quality is consistently excellent. I love how they've combined traditional coffee culture with modern convenience.",
      rating: 5,
      imageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"
    }
  ];

  const handleAddToCart = (itemName: string) => {
    setCart((prev) => {
      const item = menuItems.find((i) => i.name === itemName);
      if (!item) return prev;
      const existing = prev.find((i) => i.name === itemName);
      if (existing) {
        return prev.map((i) =>
          i.name === itemName ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    toast({
      title: "Added to Cart!",
      description: `${itemName} has been added to your order.`,
    });
  };

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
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
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const slideInLeft = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const slideInRight = {
    hidden: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  // Handle outside click for modal
  useEffect(() => {
    if (!showOrderModal) return;
    const handleClick = (e: MouseEvent) => {
      if (orderModalRef.current && !orderModalRef.current.contains(e.target as Node)) {
        setShowOrderModal(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [showOrderModal]);

  const handleOrderNav = () => setShowOrderModal(true);
  const handleOrderBuy = () => setShowOrderModal(true);
  const handleOrderSelect = (platform: 'zomato' | 'swiggy') => {
    window.open(ORDER_LINKS[platform], '_blank');
    setShowOrderModal(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Header */}
      <motion.nav 
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300
          ${isHeroInView ? 'bg-transparent' : ''} shadow-lg`}
        style={!isHeroInView ? { backgroundColor: 'hsl(220, 25%, 18%)' } : {}}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        data-testid="navigation-bar"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
              <Coffee className="w-8 h-8 text-primary" data-testid="logo-icon" />
            <span className="font-serif font-bold text-2xl text-foreground">THE HIPSTERS CAFE</span>
          </motion.div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-foreground hover:text-primary transition-colors font-medium relative group" 
              data-testid="nav-home"
            >
              Home
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"
                whileHover={{ width: "100%" }}
              />
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="text-foreground hover:text-primary transition-colors font-medium relative group" 
              data-testid="nav-services"
            >
              Menu
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"
                whileHover={{ width: "100%" }}
              />
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-foreground hover:text-primary transition-colors font-medium relative group" 
              data-testid="nav-about"
            >
              About
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"
                whileHover={{ width: "100%" }}
              />
            </button>
          </div>


          <div className="flex items-center space-x-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                className="hidden md:block bg-primary text-primary-foreground px-6 py-2 rounded-full hover:bg-primary/90 transition-colors font-medium" 
                data-testid="button-order-now-nav"
                onClick={handleOrderNav}
              >
                Order
              </Button>
            </motion.div>
            {/* Cart Icon with badge */}
            <div className="relative">
              <ShoppingCart className="w-8 h-8 text-primary cursor-pointer" onClick={() => setShowCart((v) => !v)} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5 shadow">{cart.reduce((sum, i) => sum + i.quantity, 0)}</span>
              )}
              {/* Cart Dropdown */}
              {showCart && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4">
                  <h3 className="font-bold mb-2 text-lg text-primary">Cart</h3>
                  {cart.length === 0 ? (
                    <div className="text-muted-foreground">No items in cart.</div>
                  ) : (
                    <ul className="divide-y divide-gray-200">
                      {cart.map((item) => (
                        <li key={item.name} className="py-2 flex items-center justify-between bg-accent/30 rounded-lg mb-2 px-2">
                          <div className="flex items-center space-x-2">
                            <img src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded object-cover" />
                            <div>
                              <div className="font-medium text-primary">{item.name}</div>
                              <div className="text-xs text-muted-foreground">Qty: {item.quantity}</div>
                            </div>
                          </div>
                          <div className="flex flex-col items-end">
                            <span className="font-semibold text-primary">{item.price}</span>
                            <Button size="sm" className="mt-1 bg-primary text-primary-foreground px-3 py-1 rounded hover:bg-primary/90" onClick={handleOrderBuy}>Buy Now</Button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-foreground"
            data-testid="button-mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              className="md:hidden mt-4 p-4 bg-card rounded-lg shadow-lg" 
              data-testid="mobile-menu"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="flex flex-col space-y-3">
                <button onClick={() => scrollToSection('home')} className="text-left text-card-foreground hover:text-primary transition-colors font-medium" data-testid="mobile-nav-home">Home</button>
                <button onClick={() => scrollToSection('services')} className="text-left text-card-foreground hover:text-primary transition-colors font-medium" data-testid="mobile-nav-services">Services</button>
                <button onClick={() => scrollToSection('about')} className="text-left text-card-foreground hover:text-primary transition-colors font-medium" data-testid="mobile-nav-about">About</button>
                <Button className="bg-primary text-primary-foreground px-6 py-2 rounded-full hover:bg-primary/90 transition-colors font-medium mt-3" data-testid="button-order-now-mobile">
                  Order
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Order Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <motion.div
            ref={orderModalRef}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white rounded-2xl shadow-2xl p-8 max-w-xs w-full flex flex-col items-center border-2 border-orange-200"
          >
            <h3 className="text-2xl font-bold mb-4 text-orange-600">Order With</h3>
            <div className="flex flex-col gap-4 w-full">
              <Button
                className="bg-gradient-to-r from-red-500 via-red-400 to-orange-400 text-white font-bold text-lg py-3 rounded-xl flex items-center justify-center gap-2 hover:from-red-600 hover:to-orange-500"
                onClick={() => handleOrderSelect('zomato')}
              >
                <img src="https://cdn.iconscout.com/icon/free/png-256/zomato-1937646-1637644.png" alt="Zomato" className="w-7 h-7 rounded-full bg-white/80 p-1 shadow" />
                Zomato
              </Button>
              <Button
                className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 text-white font-bold text-lg py-3 rounded-xl flex items-center justify-center gap-2 hover:from-orange-500 hover:to-yellow-500"
                onClick={() => handleOrderSelect('swiggy')}
              >
                <img src="https://cdn.iconscout.com/icon/free/png-256/swiggy-1613371-1369418.png" alt="Swiggy" className="w-7 h-7 rounded-full bg-white/80 p-1 shadow" />
                Swiggy
              </Button>
            </div>
            <Button variant="ghost" className="mt-6 text-orange-500 font-semibold" onClick={() => setShowOrderModal(false)}>Cancel</Button>
          </motion.div>
        </div>
      )}
      {/* Hero Section */}
      <motion.section 
        id="home" 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" 
        data-testid="hero-section"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY }}
        >
          <AnimatePresence mode="wait">
            <motion.img 
              key={currentGalleryImage}
              src={galleryImages[currentGalleryImage]}
              alt="Dynamic coffee background" 
              className="w-full h-full object-cover opacity-30"
              data-testid="hero-background-image"
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/80"></div>
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"
            animate={{
              background: [
                "linear-gradient(to top, rgba(255, 153, 51, 0.1), transparent)",
                "linear-gradient(to top, rgba(255, 153, 51, 0.2), transparent)",
                "linear-gradient(to top, rgba(255, 153, 51, 0.1), transparent)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <motion.div variants={fadeInUpVariants}>
            <motion.h1 
              className="font-serif text-6xl md:text-8xl font-bold text-foreground leading-tight mb-8" 
              data-testid="hero-title"
            >
              Sip, Snack & Smile
              <motion.span 
                className="text-primary block"
                animate={{
                  textShadow: [
                    "0 0 0px rgba(255, 153, 51, 0.5)",
                    "0 0 20px rgba(255, 153, 51, 0.8)",
                    "0 0 0px rgba(255, 153, 51, 0.5)"
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                at Hispester
              </motion.span>
              Café
            </motion.h1>
          </motion.div>

          <motion.div
            className="mb-12"
            variants={fadeInUpVariants}
          >
            <motion.p 
              className="text-2xl text-muted-foreground flex items-center justify-center gap-3"
              data-testid="hero-subtitle"
            >
              <MapPin className="w-6 h-6 text-primary" />
              Ghaziabad,India
            </motion.p>
          </motion.div>

          <motion.div 
            className="mb-16 relative"
            variants={fadeInUpVariants}
          >
            <motion.div
              className="relative z-10"
              style={{ scale }}
            >
              <ThreeJSCoffee />
            </motion.div>
            <motion.div
              className="absolute inset-0 z-0"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <div className="w-64 h-64 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-xl" />
            </motion.div>
          </motion.div>

          <motion.div variants={fadeInUpVariants}>
            <motion.h2 
              className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-8"
              data-testid="hero-coder-title"
            >
              Your Next Bite is 
            </motion.h2>
          </motion.div>

          <motion.div variants={fadeInUpVariants}>
            <motion.h3 
              className="font-serif text-3xl md:text-5xl font-bold text-primary mb-4"
              data-testid="hero-best-coffee"
            >
              Waiting 
            </motion.h3>
            <motion.h4 
              className="font-serif text-2xl md:text-4xl font-bold text-foreground"
              data-testid="hero-best-coffee-for-you"
            >
              Order Now!
            </motion.h4>
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section 
        ref={statsRef}
        className="py-20 bg-card relative overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div 
            className="grid md:grid-cols-4 gap-8"
            variants={staggerContainer}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                variants={slideInLeft}
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4"
                  animate={{ rotateY: [0, 360] }}
                  transition={{ duration: 3, delay: index * 0.2, repeat: Infinity, ease: "linear" }}
                >
                  <stat.icon className="w-10 h-10 text-primary-foreground" />
                </motion.div>
                <motion.div
                  className="text-4xl font-bold text-foreground mb-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 2, delay: index * 0.2 }}
                >
                  {stat.number.toLocaleString()}{stat.suffix}
                </motion.div>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section 
  id="services" 
  ref={menuRef}
  className="py-20 bg-card relative overflow-hidden" 
  data-testid="menu-section"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
>
  <div className="relative z-10 max-w-7xl mx-auto px-6">
    <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mb-20"
      variants={staggerContainer}
    >
      {menuItems.map((item, index) => (
        <motion.div
          key={item.name}
          variants={index % 2 === 0 ? slideInLeft : slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="group bg-[#e6c7a5] border border-[#a07b4d] rounded-xl shadow-xl flex flex-col items-center p-0 overflow-hidden relative transition-transform duration-300 hover:scale-105"
        >
          {/* Image with border */}
          <motion.div
            className="w-full bg-[#3a2a1a] flex justify-center items-center p-2 relative"
            style={{ height: '220px' }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 * index }}
          >
            <motion.img
              src={item.imageUrl}
              alt={item.name}
              className="w-40 h-40 object-cover border-4 border-[#3a2a1a] bg-white rounded-md shadow-md group-hover:scale-110 transition-transform duration-500"
              style={{ marginTop: '10px', marginBottom: '10px' }}
              whileHover={{ rotate: [0, 2, -2, 0], scale: 1.08 }}
              transition={{ duration: 0.5 }}
            />
            {/* Price tag floating on image */}
            <motion.div
              className="absolute top-3 right-3 bg-gradient-to-r from-orange-400 to-amber-400 text-white font-bold px-4 py-1 rounded-full shadow-md text-lg border-2 border-white/70"
              initial={{ y: -10, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              {item.price}
            </motion.div>
          </motion.div>
          {/* Title and description with fade-in */}
          <motion.div
            className="flex-1 w-full flex flex-col items-center justify-center py-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 * index }}
          >
            <h3 className="font-serif text-3xl font-extrabold text-[#3a2a1a] mb-2 tracking-wide">
              {item.name}
            </h3>
            <p className="text-[#5c4630] text-base mb-4 px-4">
              {item.description}
            </p>
          </motion.div>
          {/* Add to Cart styled as Order Now with animation */}
          <motion.div
            className="w-full border-t border-[#a07b4d] bg-[#e6c7a5] flex justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 * index }}
          >
            <motion.button
              className="w-full py-3 text-2xl font-serif font-bold text-[#3a2a1a] bg-[#d1b08a] hover:bg-[#c49a6c] transition-colors border-none outline-none cursor-pointer tracking-wide rounded-b-xl group-hover:shadow-lg"
              style={{ letterSpacing: '1px' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleAddToCart(item.name)}
            >
              <span className="inline-block mr-2"></span> Add to Cart
            </motion.button>
          </motion.div>
        </motion.div>
      ))}

    </motion.div>

          {/* Premium Blend Section */}
       <motion.div 
  className="relative flex flex-col md:flex-row items-center justify-center min-h-[420px] mb-20 bg-[#18191b] rounded-3xl shadow-2xl overflow-hidden px-4 py-12"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8, ease: 'easeOut' }}
>
  {/* Diagonal Circle and Coffee/Food Image */}
  <div className="relative w-full md:w-1/2 flex items-center justify-center min-h-[340px] pl-0 md:pl-8">
    <motion.div
      className="relative z-0"
      style={{ width: 320, height: 320, marginLeft: '-40px' }}
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
    >
      <svg width="320" height="320" viewBox="0 0 320 320" fill="none">
        <defs>
          <linearGradient id="shiny" x1="0" y1="0" x2="320" y2="320" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fffbe6" stopOpacity="0.7" />
            <stop offset="0.5" stopColor="#b6b16b" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fffbe6" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="160" r="150" stroke="url(#shiny)" strokeWidth="5" fill="none" />
        <circle cx="250" cy="70" r="6" fill="#fffbe6" filter="url(#glow)" />
        <circle cx="160" cy="160" r="3" fill="#b6b16b" />
        <defs>
          <filter id="glow" x="-10" y="-10" width="40" height="40">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
      {/* Animated shiny sweep */}
      <motion.div
        className="absolute left-0 top-0 w-full h-full pointer-events-none"
        style={{ borderRadius: '50%' }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      >
        <div style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: 'conic-gradient(from 0deg, rgba(255,255,255,0.15) 0deg, rgba(255,255,255,0.5) 60deg, rgba(255,255,255,0.15) 120deg, transparent 360deg)',
          filter: 'blur(2px)',
        }} />
      </motion.div>
    </motion.div>
  </div>
  {/* Text and Learn More */}
  <div className="relative w-full md:w-1/2 flex flex-col items-center md:items-start justify-center px-4 mt-10 md:mt-0 md:ml-8">
    <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">Our Popular Dishes</h2>
    <p className="text-lg text-[#b6b16b] mb-6 max-w-md">These dishes are balanced, well rounded, and are slightly darker and sweeter. Discover our most loved menu items!</p>
    <button
      className="text-[#b6b16b] font-semibold text-base flex items-center gap-2 hover:underline hover:text-yellow-400 transition-colors"
      onClick={() => setShowPopularModal(true)}
    >
      Learn More <span className="text-xl">→</span>
    </button>
  </div>
  {/* Modal for Popular Dishes */}
  {showPopularModal && (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-[#23272f] rounded-2xl shadow-2xl p-8 max-w-lg w-full flex flex-col items-center border-2 border-[#b6b16b]"
      >
        <h3 className="text-2xl font-bold mb-6 text-[#b6b16b]">Popular Dishes</h3>
        {(() => {
          const dishes = [
            { name: 'Peri Peri Fries', img: 'https://res.cloudinary.com/dy30cw1k4/image/upload/v1757349561/peri_peris_fs5q1c.webp' },
            { name: 'Vada Pav', img: 'https://res.cloudinary.com/dy30cw1k4/image/upload/v1757353176/vada_pai_imhybk.webp' },
            { name: 'Spring Rolls', img: 'https://res.cloudinary.com/dy30cw1k4/image/upload/v1757349713/spring_roll_irx0xk.jpg' },
            { name: 'Sandwich', img: 'https://res.cloudinary.com/dy30cw1k4/image/upload/v1757354283/sadwich_tpb31z.jpg' },
          ];
          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full mb-6">
              {dishes.map((dish) => (
                <motion.div
                  key={dish.name}
                  className="flex flex-col items-center bg-[#18191b] rounded-xl p-4 shadow border border-[#b6b16b] w-full"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                >
                  <img src={dish.img} alt={dish.name} className="w-20 h-20 object-cover rounded-full mb-3 border-4 border-[#b6b16b]" />
                  <span className="text-white font-semibold text-lg mb-2">{dish.name}</span>
                  <motion.button
                    className="mt-2 px-5 py-2 rounded-lg bg-[#b6b16b] text-[#23272f] font-bold hover:bg-yellow-400 transition-colors shadow-lg"
                    whileHover={{ scale: 1.08, backgroundColor: '#ffe066' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAddToCart(dish.name)}
                  >
                    Add to Cart
                  </motion.button>
                </motion.div>
              ))}
            </div>
          );
        })()}
        <button className="mt-2 px-6 py-2 rounded-lg bg-[#b6b16b] text-[#23272f] font-bold hover:bg-yellow-400 transition-colors" onClick={() => setShowPopularModal(false)}>Close</button>
      </motion.div>
    </div>
  )}
</motion.div>
        </div>
      </motion.section>

      <motion.section
  className="py-12 overflow-hidden bg-background"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 1 }}
>
  <div className="max-w-7xl mx-auto px-6">
    {/* Row 1 (Left → Right) */}
    <motion.div className="whitespace-nowrap flex animate-marquee-left">
      {Array(8).fill(0).map((_, i) => (
        <span
          key={i}
          className="mx-8 flex items-center gap-2 text-4xl font-bold font-serif text-white"
        >
          <Coffee className="w-8 h-8 text-white" />
          The Hipster Café
        </span>
      ))}
    </motion.div>

    {/* Row 2 (Right → Left) */}
    <motion.div className="whitespace-nowrap flex animate-marquee-right mt-6">
      {Array(8).fill(0).map((_, i) => (
        <span
          key={i}
          className="mx-8 flex items-center gap-2 text-4xl font-bold font-serif text-white"
        >
          <Coffee className="w-8 h-8 text-white" />
          The Hipster Café
        </span>
      ))}
    </motion.div>
  </div>
</motion.section>

      {/* Interactive Gallery Section */}
      <motion.section 
        className="py-20 bg-background relative overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.h2 
            className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-12 text-center"
            variants={fadeInUpVariants}
          >
            Cafe Gallery
          </motion.h2>
          
          <motion.div 
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl group"
            variants={fadeInUpVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentGalleryImage}
                src={galleryImages[currentGalleryImage]}
                alt="Coffee gallery"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                initial={{ x: 300, opacity: 0, scale: 1.1 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                exit={{ x: -300, opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </AnimatePresence>
            
            <motion.div 
              className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
              animate={{
                background: [
                  "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
                  "linear-gradient(to top, rgba(255,153,51,0.3), transparent)",
                  "linear-gradient(to top, rgba(0,0,0,0.5), transparent)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Navigation arrows */}
            <motion.button
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => setCurrentGalleryImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)}
              whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.3)" }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </motion.button>
            
            <motion.button
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => setCurrentGalleryImage((prev) => (prev + 1) % galleryImages.length)}
              whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.3)" }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </motion.button>
            
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {galleryImages.map((_, index) => (
                <motion.button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentGalleryImage ? 'bg-primary w-8' : 'bg-white/50'
                  }`}
                  onClick={() => setCurrentGalleryImage(index)}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.8 }}
                />
              ))}
            </div>
          </motion.div>
          
          {/* Gallery thumbnails */}
          <motion.div 
            className="grid grid-cols-5 gap-4 mt-8"
            variants={staggerContainer}
          >
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                className={`relative h-20 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                  index === currentGalleryImage ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100'
                }`}
                onClick={() => setCurrentGalleryImage(index)}
                variants={fadeInUpVariants}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <img src={image} alt={`Gallery ${index + 1}`} className="w-full h-full object-cover" />
                <motion.div
                  className="absolute inset-0 bg-primary/20"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      

    <motion.section
  className="py-20 bg-card relative overflow-hidden"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
>
  <div className="max-w-5xl mx-auto px-6 py-20 text-center bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-xl border border-orange-100">
  {/* Decorative elements */}
  <div className="relative">
    <div className="absolute -top-16 left-1/4 w-14 h-14 bg-amber-200 rounded-full opacity-70 blur-sm"></div>
    <div className="absolute -top-8 right-1/4 w-10 h-10 bg-orange-300 rounded-full opacity-50 blur-sm"></div>
    
    {/* Section Title */}
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="font-serif text-4xl md:text-5xl font-bold text-amber-900 mb-4 relative z-10"
    >
      Ready to Order?
    </motion.h2>
    
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="text-lg text-amber-800 mb-12 max-w-2xl mx-auto"
    >
      Enjoy our delicious dishes from the comfort of your home. Select your preferred delivery partner.
    </motion.p>
  </div>

  {/* Buttons Container */}
  <motion.div 
    className="flex flex-col sm:flex-row justify-center gap-5 md:gap-8 relative"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.7, delay: 0.3 }}
  >

    {/* Zomato Button */}
    <motion.a
      href="https://www.zomato.com"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 10px 25px -5px rgba(226, 55, 68, 0.4)"
      }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-red-500 text-white font-semibold text-lg shadow-lg hover:bg-red-600 transition-colors relative overflow-hidden group"
    >
      {/* Animated background effect */}
      <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
      
      {/* Zomato icon */}
      <img src="https://cdn.iconscout.com/icon/free/png-256/zomato-1937646-1637644.png" alt="Zomato" className="w-7 h-7 rounded-full bg-white/80 p-1 shadow" />
        <path d="M6.48 8.14h2.71v7.72H6.48zm4.12 0h2.71v7.72h-2.71zm4.12 0h2.71v7.72h-2.71zm-8.24 9.03h11.06v2.31H6.48z"/>
      Order on Zomato
    </motion.a>

    {/* Swiggy Button */}
    <motion.a
      href="https://www.swiggy.com"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 10px 25px -5px rgba(252, 128, 25, 0.4)"
      }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-orange-500 text-white font-semibold text-lg shadow-lg hover:bg-orange-600 transition-colors relative overflow-hidden group"
    >
      {/* Animated background effect */}
      <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
      
      {/* Swiggy icon */}
      <img src="https://cdn.iconscout.com/icon/free/png-256/swiggy-1613371-1369418.png" alt="Swiggy" className="w-7 h-7 rounded-full bg-white/80 p-1 shadow" />
        <path d="M11.999 2.001c-5.514 0-9.998 4.486-9.998 9.998s4.484 9.998 9.998 9.998 9.998-4.486 9.998-9.998-4.484-9.998-9.998-9.998zm-1.999 15c-2.761 0-5-2.239-5-5s2.239-5 5-5 5 2.239 5 5-2.239 5-5 5zm8.495-6.134l-1.718-1.717-1.061 1.061 1.717 1.717-1.717 1.717 1.061 1.061 1.717-1.717 1.718 1.717 1.061-1.061-1.717-1.717 1.717-1.717-1.061-1.061-1.718 1.717z"/>
      Order on Swiggy
    </motion.a>
  </motion.div>

  {/* Delivery time info */}
  <motion.div 
    className="mt-10 text-amber-700 flex items-center justify-center gap-2"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.7, delay: 0.5 }}
  >
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
    </svg>
    <span>Average delivery time: 30-45 minutes</span>
  </motion.div>
</div>
</motion.section>

 <motion.img 
              src="https://res.cloudinary.com/dy30cw1k4/image/upload/v1757349798/logo_cafe_uhzriq.jpg" 
              alt="Premium Blend Coffee"
              className="w-64 h-64 mx-auto rounded-full object-cover mb-8 shadow-2xl"
              animate={{
                rotateY: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            />


      {/* Testimonials Section - Animated Marquee */}
      <motion.section 
        id="about" 
        className="py-20 bg-card relative overflow-hidden" 
        data-testid="testimonials-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-12"
            variants={fadeInUpVariants}
          >
            <h2 className="font-sans uppercase text-3xl md:text-4xl font-extrabold tracking-widest mb-8 text-center" data-testid="testimonials-title">
              <motion.span 
                className="bg-gradient-to-r from-orange-400 via-yellow-400 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(251,191,36,0.35)]"
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                style={{ backgroundSize: '200% 200%' }}
              >
                Testimonials
              </motion.span>
            </h2>
            <motion.p 
              className="text-lg font-medium bg-gradient-to-r from-amber-300 via-orange-400 to-amber-300 bg-clip-text text-transparent"
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              style={{ backgroundSize: '200% 200%' }}
            >
              What our coffee lovers say about us
            </motion.p>
          </motion.div>
          <motion.div className="mx-auto mb-10 h-1 w-24 bg-primary rounded-full" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }} />
          {/* Marquee container */}
          <div className="relative overflow-hidden">
            <motion.div
              className="flex gap-6 will-change-transform"
              variants={fadeInUpVariants}
              animate={{ x: [0, -1200] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              {[...testimonials, ...testimonials].map((t, index) => (
                <motion.div
                  key={`${t.name}-${index}`}
                  className={`min-w-[320px] w-[320px] h-[360px] shrink-0 rounded-2xl border-2 transition-all duration-200 hover:border-orange-500 hover:ring-4 hover:ring-orange-500 hover:ring-offset-2 hover:ring-offset-card ${
                    currentTestimonial === index ? 'border-orange-500 ring-4 ring-orange-500 ring-offset-2 ring-offset-card shadow-[0_8px_28px_rgba(234,88,12,0.25)]' : 'border-border'
                  }`}
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  onClick={() => setCurrentTestimonial(prev => prev === index ? null : index)}
                >
                  <Card className="h-full flex flex-col items-center text-center shadow-lg border-0 bg-background/70 backdrop-blur-sm rounded-2xl">
                    <div className="pt-6">
                      <img src={t.imageUrl} alt={t.name} className="w-16 h-16 rounded-full object-cover mx-auto shadow" />
                    </div>
                    <CardContent className="flex-1 w-full flex flex-col items-center px-6 py-4">
                      <h3 className="font-semibold text-card-foreground mb-2">{t.name}</h3>
                      <div className="flex items-center justify-center gap-1 mb-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'text-primary' : 'text-muted-foreground/40'}`} />
                        ))}
                      </div>
                      <p className="text-muted-foreground line-clamp-4">
                        {t.review}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
  className="py-16 bg-background border-t border-border"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={staggerContainer}
>
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid md:grid-cols-4 gap-8">
      
      {/* Logo & Description */}
      <motion.div variants={slideInLeft}>
        <div className="flex items-center space-x-3 mb-4">
          <Coffee className="w-8 h-8 text-primary" />
          <span className="font-serif font-bold text-2xl text-foreground">
            The Hipster Café
          </span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          At The Hipster Café – Savor Coffee, Cozy Vibes, and Moments You’ll Remember
        </p>
      </motion.div>

      {/* Empty / Spacer Column */}
      <motion.div variants={fadeInUpVariants}></motion.div>

      {/* Quick Links */}
      <motion.div variants={fadeInUpVariants}>
        <h3 className="font-serif text-xl font-bold text-foreground mb-4">Quick Links</h3>
        <ul className="space-y-2">
          {["home", "about", "contact", "blog"].map((section) => (
            <motion.li key={section} whileHover={{ x: 5 }}>
              <button
                onClick={() => scrollToSection(section)}
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Address */}
      <motion.div variants={slideInRight}>
        <h3 className="font-serif text-xl font-bold text-foreground mb-4">Address</h3>
        <div className="space-y-3 text-sm">
          <motion.div className="flex items-center space-x-2" whileHover={{ x: 5 }}>
            <Mail className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground">Thehipester@gmail.com</span>
          </motion.div>
          <motion.div className="flex items-center space-x-2" whileHover={{ x: 5 }}>
            <Phone className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground">+91 7503565004</span>
          </motion.div>
          <motion.div className="flex items-start space-x-2" whileHover={{ x: 5 }}>
            <MapPin className="w-5 h-5 text-primary mt-1" />
            <span className="text-muted-foreground">
              R-6/48, Zone 14, Raj Nagar, Ghaziabad, India
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>

    {/* Footer Bottom */}
    <motion.div
      className="border-t border-border mt-12 pt-8 text-center"
      variants={fadeInUpVariants}
    >
      <p className="text-muted-foreground text-sm">
        © The Hipster Café. All rights reserved.
      </p>
    </motion.div>
  </div>
</motion.footer>
    </div>
  );
}