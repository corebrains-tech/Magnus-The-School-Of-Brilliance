import { motion } from 'motion/react';
import { Trophy, Music, Palette, Dumbbell, Camera, Theater, Code, Leaf } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const activities = [
  {
    title: 'Sports & Athletics',
    description: 'From football and basketball to yoga and athletics, we encourage physical fitness and teamwork.',
    icon: Dumbbell,
    color: 'bg-blue-500/10 text-blue-500'
  },
  {
    title: 'Visual Arts',
    description: 'Painting, sketching, and sculpture classes to help students express their creativity visually.',
    icon: Palette,
    color: 'bg-pink-500/10 text-pink-500'
  },
  {
    title: 'Performing Arts',
    description: 'Music, dance, and drama programs that build confidence and stage presence.',
    icon: Theater,
    color: 'bg-purple-500/10 text-purple-500'
  },
  {
    title: 'STEM Club',
    description: 'Hands-on robotics, coding, and science experiments to spark interest in technology.',
    icon: Code,
    color: 'bg-green-500/10 text-green-500'
  },
  {
    title: 'Nature & Gardening',
    description: 'Teaching students about sustainability and the environment through our school garden.',
    icon: Leaf,
    color: 'bg-emerald-500/10 text-emerald-500'
  },
  {
    title: 'Photography',
    description: 'Learning the art of capturing moments and seeing the world through a lens.',
    icon: Camera,
    color: 'bg-orange-500/10 text-orange-500'
  }
];

export default function Activities() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-20 text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Activities</h1>
            <p className="text-xl text-primary-foreground/70 leading-relaxed">
              Beyond the classroom: exploring talents, building character, and having fun through a diverse range of co-curricular activities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-none shadow-xl rounded-[2.5rem] h-full hover:-translate-y-2 transition-transform overflow-hidden group">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/${activity.title}/600/400`} 
                    alt={activity.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <CardContent className="p-8 flex flex-col gap-4">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", activity.color)}>
                    <activity.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-primary">{activity.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {activity.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Events & Celebrations */}
      <section className="bg-secondary/10 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-8"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-heading text-primary">Events & Celebrations</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Life at Magnus is filled with vibrant celebrations and meaningful events. From Annual Days and Sports Meets to cultural festivals and science fairs, we ensure every milestone is celebrated with joy.
              </p>
              <div className="space-y-4">
                {[
                  'Annual Cultural Festival',
                  'Inter-School Sports Meet',
                  'Science & Innovation Fair',
                  'Grandparents Day Celebration',
                  'Environmental Awareness Week'
                ].map((event) => (
                  <div key={event} className="flex items-center gap-3 text-primary font-bold">
                    <Trophy className="w-5 h-5 text-secondary" />
                    {event}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <img src="https://picsum.photos/seed/school-dance/400/500" alt="Event" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/school-sports/400/300" alt="Event" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-4 pt-8">
                <img src="https://picsum.photos/seed/school-music/400/300" alt="Event" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/school-art/400/500" alt="Event" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
