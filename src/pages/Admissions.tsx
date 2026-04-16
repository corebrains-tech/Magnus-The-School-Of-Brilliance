import { motion } from 'motion/react';
import { CheckCircle2, FileText, UserPlus, Calendar, PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const steps = [
  {
    title: 'Inquiry',
    description: 'Fill out the online inquiry form or visit our campus for a detailed discussion.',
    icon: PhoneCall,
    color: 'bg-blue-500/10 text-blue-500'
  },
  {
    title: 'Campus Visit',
    description: 'Schedule a tour to see our facilities and meet our academic team.',
    icon: Calendar,
    color: 'bg-purple-500/10 text-purple-500'
  },
  {
    title: 'Registration',
    description: 'Submit the registration form along with the required documents.',
    icon: FileText,
    color: 'bg-orange-500/10 text-orange-500'
  },
  {
    title: 'Interaction',
    description: 'A friendly interaction with the child and parents to understand mutual expectations.',
    icon: UserPlus,
    color: 'bg-green-500/10 text-green-500'
  }
];

const documents = [
  'Birth Certificate (Original & Copy)',
  'Previous School Report Cards (if applicable)',
  'Transfer Certificate (Original)',
  'Passport size photographs of the child (4)',
  'Aadhar Card copies of child and parents',
  'Immunization Record / Medical Fitness Certificate'
];

export default function Admissions() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-20 text-primary-foreground relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Admissions</h1>
            <p className="text-xl text-primary-foreground/70 leading-relaxed">
              Join the Magnus family. We follow a simple and transparent admission process to ensure the best fit for your child.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold font-heading text-primary mb-6">Step-by-Step Process</h2>
          <p className="text-lg text-muted-foreground">
            We've streamlined our process to make it as smooth as possible for parents.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <Card className="border-none shadow-lg rounded-[2.5rem] h-full pt-12">
                <div className={cn("absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg", step.color, "bg-white")}>
                  <step.icon className="w-8 h-8" />
                </div>
                <CardContent className="p-8 text-center flex flex-col gap-4">
                  <h3 className="text-2xl font-bold font-heading text-primary">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/10 -translate-y-1/2" />
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Eligibility & Documents */}
      <section className="bg-secondary/10 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-8"
            >
              <h2 className="text-4xl font-bold font-heading text-primary">Eligibility & Requirements</h2>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl">
                <h4 className="text-xl font-bold text-primary mb-6">Required Documents</h4>
                <ul className="space-y-4">
                  {documents.map((doc) => (
                    <li key={doc} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-1" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 md:p-12 rounded-[3rem] shadow-2xl"
            >
              <h3 className="text-3xl font-bold font-heading text-primary mb-8">Admission Inquiry</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="parentName">Parent's Name</Label>
                    <Input id="parentName" placeholder="Enter your name" className="rounded-xl h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="childName">Child's Name</Label>
                    <Input id="childName" placeholder="Enter child's name" className="rounded-xl h-12" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="email@example.com" className="rounded-xl h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+91 00000 00000" className="rounded-xl h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="grade">Applying for Grade</Label>
                  <Input id="grade" placeholder="e.g. Nursery, Grade 1" className="rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Any Questions?</Label>
                  <Textarea id="message" placeholder="Tell us more about your child..." className="rounded-xl min-h-[120px]" />
                </div>
                <Button className="w-full h-14 rounded-xl bg-primary text-lg font-bold">Submit Inquiry</Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
