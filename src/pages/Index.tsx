import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import FloatingClouds from '@/components/birthday/FloatingClouds';
import SwayingGrass from '@/components/birthday/SwayingGrass';
import FloatingLeaves from '@/components/birthday/FloatingLeaves';
import FallingPetals from '@/components/birthday/FallingPetals';
import Butterflies from '@/components/birthday/Butterflies';
import InteractiveFlower from '@/components/birthday/InteractiveFlower';
import Confetti from '@/components/birthday/Confetti';
import SunRays from '@/components/birthday/SunRays';
import MemoryCard from '@/components/birthday/MemoryCard';
import TypewriterText from '@/components/birthday/TypewriterText';
import FloatingHearts from '@/components/birthday/FloatingHearts';
import {
  CherryBlossom,
  BirthdayCake,
  AnimatedHeart,
  SparkleStars,
  GiftBox,
  Balloon,
  PartyPopper,
  Sunshine,
  SparklingHeart,
  MagicWand
} from '@/components/birthday/AnimatedIcons';

import animeMorningStretch from '@/assets/anime-morning-stretch.png';
import animeMeadowWalk from '@/assets/anime-meadow-walk.png';
import animeBirthdayFlowers from '@/assets/anime-birthday-flowers.png';
import animeSunsetScene from '@/assets/anime-sunset-scene.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const fadeInScale = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const slideInLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const slideInRight = {
  hidden: { opacity: 0, x: 80 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const Index = () => {
  const [showMagic, setShowMagic] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="font-sans overflow-x-hidden">
      {/* Progress bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blossom via-lavender to-sky z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Scene 1: Morning Sky Intro */}
      <section className="min-h-screen relative bg-gradient-to-b from-sky via-sky-deep/30 to-meadow flex items-center justify-center overflow-hidden">
        <FloatingClouds />
        <SunRays />
        
        <motion.div 
          className="text-center z-10"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.h1 
            className="font-handwritten text-6xl md:text-8xl text-blossom-deep mb-4"
            variants={fadeInUp}
          >
            Happy Birthday
          </motion.h1>
          <motion.div 
            className="flex items-center justify-center gap-3"
            variants={fadeInUp}
          >
            <h2 className="font-handwritten text-5xl md:text-7xl text-peach-deep">
              Shamuuu!
            </h2>
            <CherryBlossom size={56} />
          </motion.div>
          <motion.p 
            className="mt-8 text-lg text-meadow-deep/80"
            variants={fadeInUp}
          >
            Scroll down for a little journey...
          </motion.p>
          <motion.div 
            className="mt-6"
            variants={fadeInUp}
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <span className="text-3xl">↓</span>
          </motion.div>
        </motion.div>
        
        <SwayingGrass />
      </section>

      {/* Scene 2: A Walk Through Nature */}
      <section className="min-h-screen relative bg-gradient-to-b from-meadow via-meadow-deep/30 to-peach flex items-center justify-center overflow-hidden">
        <FloatingLeaves />
        <Butterflies />
        
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-8 z-10">
          <motion.div 
            className="md:w-1/2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInLeft}
          >
            <motion.img 
              src={animeMeadowWalk} 
              alt="Anime girl walking in meadow" 
              className="rounded-3xl shadow-card max-w-full h-auto"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
          <motion.div 
            className="md:w-1/2 text-center md:text-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInRight}
          >
            <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
              <h2 className="font-handwritten text-4xl md:text-5xl text-meadow-deep">
                A Walk Through Life
              </h2>
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                <svg width="40" height="40" viewBox="0 0 64 64">
                  <path d="M32 56 C28 52 24 48 24 40 L24 16 C24 12 28 8 32 8 C36 8 40 12 40 16 L40 40 C40 48 36 52 32 56" fill="#22c55e" />
                  <ellipse cx="18" cy="24" rx="8" ry="12" fill="#4ade80" transform="rotate(-30 18 24)" />
                  <ellipse cx="46" cy="24" rx="8" ry="12" fill="#4ade80" transform="rotate(30 46 24)" />
                  <ellipse cx="14" cy="36" rx="6" ry="10" fill="#86efac" transform="rotate(-45 14 36)" />
                  <ellipse cx="50" cy="36" rx="6" ry="10" fill="#86efac" transform="rotate(45 50 36)" />
                </svg>
              </motion.div>
            </div>
            <TypewriterText 
              text="Every step you take spreads warmth and kindness. The world is a little brighter because you're in it."
              className="text-lg text-foreground/80 leading-relaxed"
            />
          </motion.div>
        </div>
      </section>

      {/* Scene 3: Friendship Moments */}
      <section className="min-h-screen relative bg-gradient-to-b from-peach via-peach-deep/30 to-blossom flex items-center justify-center overflow-hidden py-16">
        <FallingPetals />
        
        <motion.div 
          className="container mx-auto px-6 z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.div 
            className="flex items-center gap-3 justify-center mb-12"
            variants={fadeInUp}
          >
            <h2 className="font-handwritten text-4xl md:text-5xl text-blossom-deep text-center">
              Cherished Moments
            </h2>
            <AnimatedHeart size={48} />
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInScale}>
              <MemoryCard 
                icon={<Sunshine size={80} />}
                title="Your Radiant Smile" 
                delay={0} 
              />
            </motion.div>
            <motion.div variants={fadeInScale}>
              <MemoryCard 
                icon={<SparklingHeart size={80} />}
                title="Your Kind Heart" 
                delay={0.2} 
              />
            </motion.div>
            <motion.div variants={fadeInScale}>
              <MemoryCard 
                icon={<MagicWand size={80} />}
                title="Your Beautiful Soul" 
                delay={0.4} 
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Scene 4: The Birthday Moment */}
      <section className="min-h-screen relative bg-gradient-to-b from-blossom via-blossom-deep/30 to-lavender flex items-center justify-center overflow-hidden">
        <Confetti active={true} />
        
        <div className="container mx-auto px-6 flex flex-col md:flex-row-reverse items-center gap-8 z-10">
          <motion.div 
            className="md:w-1/2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInRight}
          >
            <motion.img 
              src={animeBirthdayFlowers} 
              alt="Anime girl with birthday flowers" 
              className="rounded-3xl shadow-card max-w-full h-auto"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
          <motion.div 
            className="md:w-1/2 text-center md:text-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInLeft}
          >
            <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
              <BirthdayCake size={48} />
              <h2 className="font-handwritten text-4xl md:text-6xl text-lavender-deep">
                Today Is Your Day!
              </h2>
              <BirthdayCake size={48} />
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              On this special day, may all your dreams bloom like flowers in spring. 
              You deserve all the happiness in the world!
            </p>
            <motion.div 
              className="flex justify-center md:justify-start gap-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={fadeInScale}>
                <Balloon size={48} color="#f43f5e" />
              </motion.div>
              <motion.div variants={fadeInScale}>
                <GiftBox size={48} />
              </motion.div>
              <motion.div variants={fadeInScale}>
                <PartyPopper size={48} />
              </motion.div>
              <motion.div variants={fadeInScale}>
                <SparkleStars size={48} />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Scene 5: Wish Garden */}
      <section className="min-h-screen relative bg-gradient-to-b from-lavender via-sunshine/50 to-meadow flex items-center justify-center overflow-hidden py-16">
        <FloatingLeaves />
        
        <motion.div 
          className="container mx-auto px-6 z-10 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.div 
            className="flex items-center gap-3 justify-center mb-4"
            variants={fadeInUp}
          >
            <h2 className="font-handwritten text-4xl md:text-5xl text-meadow-deep">
              Tap a Flower, Make a Wish
            </h2>
            <motion.svg 
              width="40" 
              height="40" 
              viewBox="0 0 64 64"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <ellipse cx="32" cy="14" rx="8" ry="12" fill="#f472b6" />
              <ellipse cx="18" cy="24" rx="8" ry="12" fill="#fb7185" transform="rotate(-45 18 24)" />
              <ellipse cx="46" cy="24" rx="8" ry="12" fill="#f9a8d4" transform="rotate(45 46 24)" />
              <ellipse cx="20" cy="40" rx="8" ry="12" fill="#fda4af" transform="rotate(-20 20 40)" />
              <ellipse cx="44" cy="40" rx="8" ry="12" fill="#fecdd3" transform="rotate(20 44 40)" />
              <circle cx="32" cy="32" r="6" fill="#fbbf24" />
            </motion.svg>
          </motion.div>
          <motion.p 
            className="text-foreground/70 mb-12"
            variants={fadeInUp}
          >
            Click on each flower to reveal a birthday wish!
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-8 max-w-3xl mx-auto"
            variants={staggerContainer}
          >
            {[
              { color: "#F8B4D9", wish: "May your year be filled with endless joy! 🌸" },
              { color: "#FCD5CE", wish: "Wishing you adventures that take your breath away! 🦋" },
              { color: "#D8B4FE", wish: "May love surround you every single day! 💜" },
              { color: "#FBBF24", wish: "Shine bright like the sunshine you are! ☀️" },
              { color: "#A7F3D0", wish: "May your dreams grow bigger than ever! 🌿" }
            ].map((flower, i) => (
              <motion.div key={i} variants={fadeInScale}>
                <InteractiveFlower color={flower.color} wish={flower.wish} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Scene 6: A Little Magic */}
      <section className="min-h-screen relative bg-gradient-to-b from-meadow via-sky/50 to-lavender flex items-center justify-center overflow-hidden">
        {showMagic && <Butterflies />}
        <FloatingHearts trigger={showHearts} />
        
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-8 z-10">
          <motion.div 
            className="md:w-1/2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInLeft}
            onViewportEnter={() => setTimeout(() => setShowMagic(true), 500)}
          >
            <motion.img 
              src={animeMorningStretch} 
              alt="Anime girl stretching in morning light" 
              className="rounded-3xl shadow-card max-w-full h-auto"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
          <motion.div 
            className="md:w-1/2 text-center md:text-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInRight}
          >
            <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
              <h2 className="font-handwritten text-4xl md:text-5xl text-lavender-deep">
                A Little Magic
              </h2>
              <SparkleStars size={48} />
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              You bring magic to ordinary days. Your presence makes everything feel special and wonderful.
            </p>
            <motion.button 
              onClick={() => setShowHearts(true)}
              className="px-8 py-3 bg-gradient-to-r from-blossom to-lavender text-white rounded-full font-medium shadow-card flex items-center gap-2 mx-auto md:mx-0"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 40px -10px hsl(340 70% 60% / 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              Send Some Love <AnimatedHeart size={24} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Scene 7: Personal Note + Sunset Finale */}
      <section className="min-h-screen relative bg-gradient-to-b from-peach via-sunshine to-blossom flex items-center justify-center overflow-hidden py-16">
        <FloatingClouds />
        
        <motion.div 
          className="container mx-auto px-6 flex flex-col items-center z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.img 
            src={animeSunsetScene} 
            alt="Anime sunset scene" 
            className="rounded-3xl shadow-card max-w-md w-full h-auto mb-8"
            variants={fadeInScale}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          />
          
          <motion.div 
            className="text-center max-w-2xl"
            variants={fadeInUp}
          >
            <div className="flex items-center gap-3 justify-center mb-6">
              <h2 className="font-handwritten text-5xl md:text-6xl text-blossom-deep">
                From the Heart
              </h2>
              <motion.svg 
                width="48" 
                height="48" 
                viewBox="0 0 64 64"
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <rect x="12" y="20" width="40" height="32" rx="2" fill="#fecdd3" />
                <polygon points="12,20 32,38 52,20" fill="#fda4af" />
                <polygon points="12,52 32,34 52,52" fill="#fb7185" />
                <motion.path
                  d="M32 36 C26 32 22 28 22 24 C22 20 26 18 30 20 C32 22 32 22 32 22 C32 22 32 22 34 20 C38 18 42 20 42 24 C42 28 38 32 32 36"
                  fill="#f43f5e"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                  style={{ transformOrigin: "32px 28px" }}
                />
              </motion.svg>
            </div>
            <motion.div 
              className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-card"
              whileHover={{ boxShadow: "0 20px 50px -15px hsl(340 70% 60% / 0.3)" }}
            >
              <p className="text-lg text-foreground/90 leading-relaxed mb-4">
                Dear Shamuuu,
              </p>
              <p className="text-foreground/80 leading-relaxed mb-4">
                On your special day, I want you to know how incredibly amazing you are. 
                Your kindness, your laughter, and your beautiful spirit make the world a better place.
              </p>
              <p className="text-foreground/80 leading-relaxed mb-4">
                May this new year of your life bring you endless happiness, 
                wonderful adventures, and all the love your heart can hold.
              </p>
              <p className="font-handwritten text-2xl text-blossom-deep mt-6 flex items-center justify-center gap-2">
                Happy Birthday! <BirthdayCake size={32} /> <SparkleStars size={28} />
              </p>
              <p className="font-handwritten text-xl text-lavender-deep mt-2 flex items-center justify-center gap-2">
                With love and warmest wishes <AnimatedHeart size={24} />
              </p>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="mt-12 flex gap-6"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInScale}>
              <CherryBlossom size={56} />
            </motion.div>
            <motion.div variants={fadeInScale}>
              <BirthdayCake size={56} />
            </motion.div>
            <motion.div variants={fadeInScale}>
              <AnimatedHeart size={56} />
            </motion.div>
            <motion.div variants={fadeInScale}>
              <SparkleStars size={56} />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Index;
