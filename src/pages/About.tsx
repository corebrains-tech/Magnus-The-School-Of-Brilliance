import { motion } from 'motion/react';
import { Target, Eye, Heart, Shield, Users, Lightbulb } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const values = [
  {
    title: 'Trust',
    description: 'Building strong relationships with parents and students through transparency and reliability.',
    icon: Shield,
    color: 'bg-primary/10 text-primary'
  },
  {
    title: 'Care',
    description: 'Providing a nurturing environment where every child feels safe, loved, and supported.',
    icon: Heart,
    color: 'bg-secondary/10 text-secondary'
  },
  {
    title: 'Excellence',
    description: 'Striving for the highest standards in academics, co-curriculars, and character building.',
    icon: Target,
    color: 'bg-accent/10 text-accent'
  }
];

export default function About() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-20 text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">About Magnus</h1>
            <p className="text-xl text-primary-foreground/70 leading-relaxed">
              Discover our journey, our vision, and the passionate team dedicated to nurturing the next generation of brilliant minds.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-4xl font-bold font-heading text-primary">Our Story</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded with a vision to revolutionize primary education, Magnus The School of Brilliance has grown from a small dream into a vibrant community of learners. We believe that every child is born with a unique spark of brilliance, and our mission is to provide the right environment for that spark to become a flame.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Located in the heart of Miyapur, Hyderabad, we have consistently set benchmarks in activity-based learning and personal student care. Our approach combines traditional values with modern pedagogical techniques.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl rotate-3">
              <img 
                src="https://picsum.photos/seed/kids-reading-books/800/800" 
                alt="School history" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-secondary rounded-[3rem] -z-10 -rotate-3" />
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-secondary/10 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 rounded-[3rem] shadow-xl flex flex-col gap-6"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold font-heading text-primary">Our Vision</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be a global leader in early childhood and primary education, recognized for fostering innovation, empathy, and academic excellence in every student.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-12 rounded-[3rem] shadow-xl flex flex-col gap-6"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center">
                <Target className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-3xl font-bold font-heading text-primary">Our Mission</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To provide a safe, nurturing, and stimulating environment where activity-based learning empowers students to become lifelong learners and responsible global citizens.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-bold tracking-widest uppercase text-sm">Our Values</span>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-primary mt-4">The Magnus Foundation</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-none shadow-lg rounded-[2.5rem] h-full">
                <CardContent className="p-10 flex flex-col items-center text-center gap-6">
                  <div className={cn("w-20 h-20 rounded-full flex items-center justify-center", value.color)}>
                    <value.icon className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold font-heading text-primary">{value.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="container mx-auto px-4">
        <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-primary-foreground grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl md:text-5xl font-bold font-heading">Our Teaching Philosophy</h2>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Child-Centric Approach</h4>
                  <p className="text-primary-foreground/70">We believe every child learns differently. Our methods are tailored to individual learning styles.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Collaborative Learning</h4>
                  <p className="text-primary-foreground/70">Encouraging students to work together, share ideas, and build social skills from a young age.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden mt-12">
              <img src="https://picsum.photos/seed/teacher-explaining/400/600" alt="Learning" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-[3/4] rounded-3xl overflow-hidden">
              <img src="https://picsum.photos/seed/child-writing/400/600" alt="Learning" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
