import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ImageGalleryProps {
  images: string[]
  name: string
}

export function ImageGallery({ images, name }: ImageGalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const main = images[0]
  const rest = images.slice(1, 5)

  return (
    <>
      <div className="grid gap-2 overflow-hidden rounded-2xl sm:gap-3 md:grid-cols-4 md:grid-rows-2">
        <button
          type="button"
          className="relative aspect-[4/3] overflow-hidden md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[420px]"
          onClick={() => setLightbox(0)}
        >
          <img
            src={main}
            alt={`${name} main view`}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </button>
        {rest.map((src, i) => (
          <button
            key={src}
            type="button"
            className="relative hidden aspect-[4/3] overflow-hidden sm:block"
            onClick={() => setLightbox(i + 1)}
          >
            <img
              src={src}
              alt={`${name} photo ${i + 2}`}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
            onClick={() => setLightbox(null)}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-4 text-white hover:bg-white/10"
              onClick={() => setLightbox(null)}
              aria-label="Close gallery"
            >
              <X className="h-6 w-6" />
            </Button>
            <motion.img
              key={lightbox}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={images[lightbox]}
              alt={`${name} enlarged`}
              className="max-h-[85vh] max-w-full rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
