import { motion } from 'motion/react';
import { BookOpen, Brain, Pencil, Microscope, Music, Globe, Calculator, Languages, Palette } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

const subjects = [
  { name: 'Mathematics', icon: Calculator, color: 'text-blue-500' },
  { name: 'Science', icon: Microscope, color: 'text-green-500' },
  { name: 'English', icon: Languages, color: 'text-purple-500' },
  { name: 'Social Studies', icon: Globe, color: 'text-orange-500' },
  { name: 'Arts & Crafts', icon: Palette, color: 'text-pink-500' },
  { name: 'Music & Dance', icon: Music, color: 'text-yellow-500' },
];

const curriculumDetails = [
  {
    title: 'Pre-Primary (Nursery to UKG)',
    content: 'Our pre-primary curriculum focuses on the development of motor skills, social interaction, and basic literacy and numeracy through play-way methods. We use the Montessori approach combined with modern activity-based tools.'
  },
  {
    title: 'Primary (Grade 1 to 5)',
    content: 'The primary years focus on building a strong foundation in core subjects while encouraging critical thinking and problem-solving. We follow a balanced curriculum that integrates academic rigor with creative expression.'
  },
  {
    title: 'Assessment System',
    content: 'We believe in continuous and comprehensive evaluation rather than high-pressure exams. Our assessments track progress across academic, social, and emotional domains through projects, presentations, and periodic reviews.'
  }
];

export default function Academics() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-20 text-primary-foreground relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Academics</h1>
            <p className="text-xl text-primary-foreground/70 leading-relaxed">
              A holistic curriculum designed to foster critical thinking, creativity, and a lifelong love for learning.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <h2 className="text-4xl font-bold font-heading text-primary">Our Curriculum</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Magnus, we follow a curriculum that is both challenging and supportive. We integrate the best practices from various educational boards to ensure our students are well-prepared for the future.
            </p>
            <Accordion type="single" collapsible className="w-full">
              {curriculumDetails.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b-primary/10">
                  <AccordionTrigger className="text-xl font-bold text-primary hover:text-accent transition-colors">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-lg leading-relaxed pt-4">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="space-y-6">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
                <img src="https://picsum.photos/seed/math-class/400/400" alt="Classroom" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl">
                <img src="https://picsum.photos/seed/science-experiment/400/533" alt="Classroom" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl">
                <img src="https://picsum.photos/seed/library-kids/400/533" alt="Classroom" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
                <img src="https://picsum.photos/seed/art-class-kids/400/400" alt="Classroom" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Subjects */}
      <section className="bg-secondary/10 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold font-heading text-primary mb-6">Core Subjects & Beyond</h2>
            <p className="text-lg text-muted-foreground">
              We offer a wide range of subjects to ensure a well-rounded education.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {subjects.map((subject, index) => (
              <motion.div
                key={subject.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-none shadow-md hover:shadow-lg transition-all hover:-translate-y-2 rounded-3xl bg-white">
                  <CardContent className="p-8 flex flex-col items-center text-center gap-4">
                    <div className={cn("w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center", subject.color)}>
                      <subject.icon className="w-8 h-8" />
                    </div>
                    <h4 className="font-bold text-primary">{subject.name}</h4>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methods */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col gap-6">
            <div className="w-14 h-14 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center">
              <Brain className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold font-heading text-primary">Inquiry-Based</h3>
            <p className="text-muted-foreground leading-relaxed">
              Encouraging students to ask questions, investigate, and find answers themselves through guided exploration.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="w-14 h-14 bg-secondary text-secondary-foreground rounded-2xl flex items-center justify-center">
              <Pencil className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold font-heading text-primary">Skill-Focused</h3>
            <p className="text-muted-foreground leading-relaxed">
              Focusing on developing essential 21st-century skills like communication, collaboration, and digital literacy.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="w-14 h-14 bg-accent text-accent-foreground rounded-2xl flex items-center justify-center">
              <BookOpen className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold font-heading text-primary">Resource-Rich</h3>
            <p className="text-muted-foreground leading-relaxed">
              Utilizing a wide variety of learning materials, from traditional books to interactive digital resources.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
