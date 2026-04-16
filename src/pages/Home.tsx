import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Heart, 
  BookOpen, 
  Palette, 
  Users,
  CheckCircle2,
  Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

const highlights = [
  {
    icon: Star,
    title: 'Academic Excellence',
    description: 'A curriculum designed to challenge and inspire young minds to reach their full potential.',
    color: 'bg-primary/10 text-primary'
  },
  {
    icon: Palette,
    title: 'Activity-Based Learning',
    description: 'Learning by doing. We integrate arts, sports, and hands-on projects into daily lessons.',
    color: 'bg-secondary/10 text-secondary'
  },
  {
    icon: Heart,
    title: 'Personal Care',
    description: 'Small class sizes ensure every child receives individual attention and emotional support.',
    color: 'bg-accent/10 text-accent'
  }
];

const reviewInsights = [
  { label: 'Strong academic performance', icon: Star },
  { label: 'Well-planned activities', icon: Target },
  { label: 'Personal attention to students', icon: Users },
  { label: 'Positive parent satisfaction', icon: Heart },
];

const testimonials = [
  {
    name: 'Padmarao Edapalapati',
    role: 'Parent',
    content: 'Very good school in Mayuri Nagar area. Good in academics and activities, their planning is impressive.',
    avatar: 'https://picsum.photos/seed/p1/100/100',
    rating: 5
  },
  {
    name: 'Narayanababu K',
    role: 'Local Guide',
    content: 'Very good school in Mayuri Nagar, Nizampet.',
    avatar: 'https://picsum.photos/seed/p2/100/100',
    rating: 5
  },
  {
    name: 'Manjula Chandra',
    role: 'Parent',
    content: 'The Magnus School is very good in academics and activities.',
    avatar: 'https://picsum.photos/seed/p3/100/100',
    rating: 5
  },
  {
    name: 'Mareddy Krishna Manohar Reddy',
    role: 'Local Guide',
    content: 'My kids are studying in this school.',
    avatar: 'https://picsum.photos/seed/p4/100/100',
    rating: 5
  },
  {
    name: 'Arun Nair',
    role: 'Parent',
    content: 'Good personal care for children.',
    avatar: 'https://picsum.photos/seed/p5/100/100',
    rating: 5
  }
];

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/classroom-kids/1920/1080" 
            alt="Students in classroom" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block py-1 px-4 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-bold mb-6 border border-secondary/30">
                Admissions Open for 2026-27
              </span>
              <h1 className="text-5xl md:text-7xl font-bold font-heading text-primary leading-[1.1] mb-6">
                Nurturing the <span className="text-secondary">Brilliance</span> Within Every Child
              </h1>
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl">
                At Magnus, we combine academic excellence with activity-based learning to create a safe, nurturing, and modern environment for your child.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button render={<Link to="/admissions">Enroll Your Child Today</Link>} nativeButton={false} size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 h-14 text-lg" />
                <Button render={<Link to="/contact">Contact Us</Link>} nativeButton={false} variant="outline" size="lg" className="rounded-full px-8 border-primary text-primary hover:bg-primary/5 h-14 text-lg" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-none shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 rounded-[2.5rem] overflow-hidden h-full bg-white/50 backdrop-blur-sm border border-white/20">
                <CardContent className="p-10 flex flex-col gap-4">
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner", item.color)}>
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-primary">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className="container mx-auto px-4 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white bg-white flex items-center justify-center p-8">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZrfZD_b13xKqpnQLSH-9GnJbN59dwb2tu5Q&s" 
                alt="Magnus School Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-8 -right-8 bg-secondary p-8 rounded-[2.5rem] shadow-2xl hidden md:block border-4 border-white"
            >
              <p className="text-5xl font-bold text-secondary-foreground">10+</p>
              <p className="text-sm font-bold uppercase tracking-wider text-secondary-foreground/80">Years of Excellence</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-2">
              <span className="text-accent font-bold tracking-[0.2em] uppercase text-sm">About Magnus</span>
              <h2 className="text-4xl md:text-6xl font-bold font-heading text-primary leading-tight">Where Learning Meets <span className="text-secondary">Joy</span></h2>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Magnus The School of Brilliance is more than just an educational institution. It's a place where curiosity is celebrated, and every child is encouraged to explore their unique talents in a safe, nurturing environment.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {['Holistic Development', 'Safe Campus', 'Modern Curriculum', 'Expert Mentors'].map((item) => (
                <div key={item} className="flex items-center gap-3 text-primary font-bold text-lg">
                  <div className="bg-accent/20 p-1 rounded-full">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                  </div>
                  {item}
                </div>
              ))}
            </div>
            <Button render={<Link to="/about" className="flex items-center gap-2">Learn More About Us <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" /></Link>} nativeButton={false} variant="link" className="text-primary p-0 w-fit text-xl group h-auto hover:no-underline" />
          </motion.div>
        </div>
      </section>

      {/* Reviews & Testimonials Section */}
      <section className="bg-primary/5 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-accent font-bold tracking-[0.2em] uppercase text-sm">Reviews & Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-primary mt-4 mb-8">What Our Parents Say</h2>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 bg-white p-8 rounded-[2.5rem] shadow-xl border border-primary/5">
              <div className="flex flex-col items-center gap-2">
                <p className="text-5xl font-bold text-primary">4.4 <span className="text-2xl text-muted-foreground">/ 5</span></p>
                <div className="flex gap-1">
                  {[1,2,3,4].map(i => <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />)}
                  <Star className="w-5 h-5 text-secondary" />
                </div>
                <p className="text-sm font-medium text-muted-foreground">Based on 20 Reviews</p>
              </div>
              <div className="hidden md:block w-px h-20 bg-primary/10" />
              <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-left">
                {reviewInsights.map(insight => (
                  <div key={insight.label} className="flex items-center gap-2 text-sm font-bold text-primary/80">
                    <insight.icon className="w-4 h-4 text-accent" />
                    {insight.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <Carousel className="max-w-5xl mx-auto">
            <CarouselContent>
              {testimonials.map((item) => (
                <CarouselItem key={item.name} className="md:basis-1/2 lg:basis-1/3">
                  <Card className="border-none bg-white shadow-xl rounded-[2.5rem] mx-2 h-full hover:shadow-2xl transition-all">
                    <CardContent className="p-8 flex flex-col gap-6 h-full">
                      <div className="flex gap-1">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                        ))}
                      </div>
                      <p className="text-lg italic text-muted-foreground leading-relaxed flex-grow">
                        "{item.content}"
                      </p>
                      <div className="flex items-center gap-4 pt-4 border-t border-primary/5">
                        <img 
                          src={item.avatar} 
                          alt={item.name} 
                          className="w-12 h-12 rounded-full border-2 border-secondary shadow-md"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="font-bold text-primary text-sm">{item.name}</h4>
                          <p className="text-xs text-accent font-bold uppercase tracking-wider">{item.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-12">
              <CarouselPrevious className="static translate-y-0 text-primary border-primary hover:bg-primary hover:text-white" />
              <CarouselNext className="static translate-y-0 text-primary border-primary hover:bg-primary hover:text-white" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* Programs Section Preview */}
      <section className="container mx-auto px-4">
        <div className="bg-primary rounded-[4rem] p-12 md:p-24 text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] opacity-10" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-8">
              <h2 className="text-4xl md:text-6xl font-bold font-heading leading-tight">Excellence in Every Grade</h2>
              <p className="text-xl text-primary-foreground/70 leading-relaxed">
                Our programs are designed to provide a seamless educational journey from pre-primary to primary school, focusing on activity-based learning.
              </p>
              <div className="flex flex-col gap-4">
                <div className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-sm">
                  <h4 className="text-2xl font-bold mb-2 text-secondary">Pre-Primary School</h4>
                  <p className="text-primary-foreground/60">Nurturing curiosity and social skills through play and exploration.</p>
                </div>
                <div className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-sm">
                  <h4 className="text-2xl font-bold mb-2 text-accent">Primary School</h4>
                  <p className="text-primary-foreground/60">Building strong academic foundations and critical thinking skills.</p>
                </div>
              </div>
              <Button render={<Link to="/academics">Explore Curriculum</Link>} nativeButton={false} size="lg" className="rounded-full w-fit px-10 bg-secondary text-secondary-foreground hover:bg-secondary/90 h-14 text-lg font-bold" />
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/20">
                <img 
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop" 
                  alt="Students achieving excellence" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent rounded-full blur-3xl opacity-30 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-secondary rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-secondary/20"
        >
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-[100px]" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full translate-x-1/2 translate-y-1/2 blur-[100px]" />
          
          <div className="relative z-10 max-w-3xl mx-auto flex flex-col gap-10">
            <h2 className="text-4xl md:text-7xl font-bold font-heading text-secondary-foreground leading-tight">
              Ready to Witness Your Child's Brilliance?
            </h2>
            <p className="text-xl text-secondary-foreground/80 font-bold">
              Join the Magnus family and give your child the best foundation for a successful future.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Button render={<Link to="/admissions">Apply Now</Link>} nativeButton={false} size="lg" className="rounded-full px-12 bg-primary text-primary-foreground hover:bg-primary/90 text-xl h-16 shadow-xl shadow-primary/20" />
              <Button render={<Link to="/contact">Book a Campus Tour</Link>} nativeButton={false} variant="outline" size="lg" className="rounded-full px-12 border-primary text-primary hover:bg-primary/10 text-xl h-16 bg-white/50 backdrop-blur-sm" />
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
