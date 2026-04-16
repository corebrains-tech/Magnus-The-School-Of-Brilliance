import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const contactInfo = [
  {
    title: 'Visit Us',
    details: 'Miyapur, Hyderabad, Telangana, India',
    icon: MapPin,
    color: 'bg-blue-500/10 text-blue-500'
  },
  {
    title: 'Call Us',
    details: '+91 88856 65018',
    icon: Phone,
    color: 'bg-green-500/10 text-green-500'
  },
  {
    title: 'Email Us',
    details: 'info@magnusschool.com',
    icon: Mail,
    color: 'bg-purple-500/10 text-purple-500'
  },
  {
    title: 'Working Hours',
    details: 'Mon - Sat: 8:30 AM - 4:30 PM',
    icon: Clock,
    color: 'bg-orange-500/10 text-orange-500'
  }
];

export default function Contact() {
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
            <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Contact Us</h1>
            <p className="text-xl text-primary-foreground/70 leading-relaxed">
              Have questions? We're here to help. Reach out to us via phone, email, or visit our campus.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-none shadow-lg rounded-[2.5rem] h-full">
                <CardContent className="p-8 flex flex-col items-center text-center gap-4">
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", info.color)}>
                    <info.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-primary">{info.title}</h3>
                  <p className="text-muted-foreground">{info.details}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-12 rounded-[3rem] shadow-2xl"
          >
            <h2 className="text-3xl font-bold font-heading text-primary mb-8">Send us a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" className="rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="rounded-xl h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="How can we help?" className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Write your message here..." className="rounded-xl min-h-[150px]" />
              </div>
              <Button className="w-full h-14 rounded-xl bg-primary text-lg font-bold flex items-center gap-2">
                <Send className="w-5 h-5" /> Send Message
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white relative group">
              {/* Placeholder for Google Map */}
              <div className="w-full h-full bg-gray-200 relative flex items-center justify-center">
                <img 
                  src="https://picsum.photos/seed/school-location-map/800/600" 
                  alt="Map placeholder" 
                  className="w-full h-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-primary/20 backdrop-blur-[2px]">
                  <div className="bg-white p-4 rounded-full shadow-xl mb-4">
                    <MapPin className="w-10 h-10 text-primary" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2 drop-shadow-md">Our Location</h4>
                  <p className="text-white font-bold drop-shadow-md max-w-xs">Miyapur, Hyderabad, Telangana, India</p>
                  <Button render={<a 
                      href="https://www.google.com/maps/place/Magnus+The+school+of+Brilliance/@17.5096954,78.3698502,17z/data=!4m6!3m5!1s0x3bcb93b07ad88229:0xbd3afafbbd5e00c7!8m2!3d17.5096954!4d78.3724251!16s%2Fg%2F11rznxblbt?entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Get Directions
                    </a>} nativeButton={false} className="mt-6 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-lg" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
