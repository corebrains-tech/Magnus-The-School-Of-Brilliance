import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const categories = ['All', 'Classroom', 'Activities', 'Events', 'Campus'];

const images = [
  { id: 1, category: 'Classroom', src: 'https://picsum.photos/seed/edu-class-1/800/600', title: 'Interactive Learning' },
  { id: 2, category: 'Activities', src: 'https://picsum.photos/seed/edu-art-1/800/600', title: 'Art Workshop' },
  { id: 3, category: 'Events', src: 'https://picsum.photos/seed/edu-event-1/800/600', title: 'Annual Day' },
  { id: 4, category: 'Campus', src: 'https://picsum.photos/seed/edu-campus-1/800/600', title: 'School Playground' },
  { id: 5, category: 'Classroom', src: 'https://picsum.photos/seed/edu-lab-1/800/600', title: 'Science Lab' },
  { id: 6, category: 'Activities', src: 'https://picsum.photos/seed/edu-music-1/800/600', title: 'Music Class' },
  { id: 7, category: 'Events', src: 'https://picsum.photos/seed/edu-sports-1/800/600', title: 'Sports Meet' },
  { id: 8, category: 'Campus', src: 'https://picsum.photos/seed/edu-library-1/800/600', title: 'Library' },
  { id: 9, category: 'Classroom', src: 'https://picsum.photos/seed/edu-group-1/800/600', title: 'Group Discussion' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <div className="flex flex-col gap-16 pb-24">
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-20 text-primary-foreground relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold font-heading mb-6">Gallery</h1>
            <p className="text-xl text-primary-foreground/70 leading-relaxed">
              A visual journey through the vibrant life at Magnus The School of Brilliance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? 'default' : 'outline'}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-8 transition-all",
                activeCategory === cat 
                  ? "bg-primary text-primary-foreground" 
                  : "border-primary text-primary hover:bg-primary/5"
              )}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Image Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="group relative overflow-hidden rounded-[2rem] border-none shadow-lg aspect-[4/3]">
                  <img 
                    src={image.src} 
                    alt={image.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                    <span className="text-secondary text-xs font-bold uppercase tracking-widest mb-2">{image.category}</span>
                    <h4 className="text-white text-xl font-bold font-heading">{image.title}</h4>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
