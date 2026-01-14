"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  Zap,
  Monitor,
  Lightbulb,
  Heart,
  Users,
  Share2,
} from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
}

function HeroSection({ title, subtitle }: HeroSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } },
  };

  return (
    <section
      ref={ref}
      className="relative h-[calc(100vh-80px)] overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="https://placehold.co/1920x1080/0F172A/6366F1/png?text=Hero"
          alt="Hero background"
          fill
          className="object-cover"
          style={{ transform: "translateY(" + y.get() + ")" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      </div>

      <div className="container relative z-10 flex flex-col items-center justify-center h-full text-center">
        <motion.h1
          variants={textVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-[clamp(3rem,10vw,8rem)] font-extrabold text-white leading-[0.9] tracking-tight mb-4 bg-gradient-to-r from-purple-400 to-blue-300 bg-clip-text text-transparent"
        >
          {title}
        </motion.h1>
        <motion.p
          variants={textVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-lg text-gray-300 max-w-2xl mb-8"
        >
          {subtitle}
        </motion.p>
        <motion.div
          variants={textVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Link
            href="/products"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-full transition-colors duration-300 shadow-md"
          >
            Explore Modular Laptops <ChevronRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

interface FeaturesGridProps {}

function FeaturesGrid({}: FeaturesGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Feature 1 */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300"
          >
            <Zap size={32} className="text-blue-400 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Unleash Your Potential
            </h3>
            <p className="text-gray-300">
              Experience seamless performance with our cutting-edge modular
              design.
            </p>
          </motion.div>

          {/* Feature 2 */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300"
          >
            <Monitor size={32} className="text-green-400 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Customize Your Experience
            </h3>
            <p className="text-gray-300">
              Tailor your laptop to your exact needs with swappable components.
            </p>
          </motion.div>

          {/* Feature 3 */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300"
          >
            <Lightbulb size={32} className="text-yellow-400 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Future-Proof Your Investment
            </h3>
            <p className="text-gray-300">
              Upgrade components instead of replacing your entire laptop.
            </p>
          </motion.div>

          {/* Feature 4 */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300"
          >
            <Heart size={32} className="text-red-400 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Sustainable Technology
            </h3>
            <p className="text-gray-300">
              Reduce e-waste and contribute to a greener future.
            </p>
          </motion.div>

          {/* Feature 5 */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300"
          >
            <Users size={32} className="text-purple-400 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Join the Community
            </h3>
            <p className="text-gray-300">
              Connect with like-minded individuals and share your modular
              laptop experience.
            </p>
          </motion.div>

          {/* Feature 6 */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300"
          >
            <Share2 size={32} className="text-cyan-400 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Share Your Creation
            </h3>
            <p className="text-gray-300">
              Showcase your unique modular laptop configuration with the world.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface BenefitsSectionProps {}

function BenefitsSection({}: BenefitsSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container">
        <motion.h2
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white text-center mb-12"
        >
          Unlock the Power of Modularity
        </motion.h2>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Benefit 1 */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6"
          >
            <h3 className="text-xl font-semibold text-white mb-2">
              Cost-Effective Upgrades
            </h3>
            <p className="text-gray-300">
              Replace only the components you need, saving money and reducing
              waste.
            </p>
            <Image
              src="https://placehold.co/600x400/0F172A/10B981/png?text=Cost+Savings"
              alt="Cost Savings"
              width={600}
              height={400}
              className="rounded-lg mt-4"
            />
          </motion.div>

          {/* Benefit 2 */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6"
          >
            <h3 className="text-xl font-semibold text-white mb-2">
              Extended Lifespan
            </h3>
            <p className="text-gray-300">
              Keep your laptop running smoothly for years to come with easy
              component replacements.
            </p>
            <Image
              src="https://placehold.co/600x400/0F172A/3B82F6/png?text=Laptop+Lifespan"
              alt="Laptop Lifespan"
              width={600}
              height={400}
              className="rounded-lg mt-4"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface TestimonialsSectionProps {}

function TestimonialsSection({}: TestimonialsSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <motion.h2
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white text-center mb-12"
        >
          What Our Customers Are Saying
        </motion.h2>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Testimonial 1 */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6"
          >
            <p className="text-gray-300 italic mb-4">
              "I love the modular design! It's so easy to upgrade and customize
              my laptop."
            </p>
            <div className="flex items-center">
              <Image
                src="https://placehold.co/200x200/0F172A/FFFFFF/png?text=Customer+1"
                alt="Customer 1"
                width={50}
                height={50}
                className="rounded-full mr-3"
              />
              <div>
                <h4 className="text-white font-semibold">John Doe</h4>
                <p className="text-gray-400 text-sm">Tech Enthusiast</p>
              </div>
            </div>
          </motion.div>

          {/* Testimonial 2 */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6"
          >
            <p className="text-gray-300 italic mb-4">
              "This is the most sustainable laptop I've ever owned. I feel good
              about reducing e-waste."
            </p>
            <div className="flex items-center">
              <Image
                src="https://placehold.co/200x200/0F172A/FFFFFF/png?text=Customer+2"
                alt="Customer 2"
                width={50}
                height={50}
                className="rounded-full mr-3"
              />
              <div>
                <h4 className="text-white font-semibold">Jane Smith</h4>
                <p className="text-gray-400 text-sm">Environmentalist</p>
              </div>
            </div>
          </motion.div>

          {/* Testimonial 3 */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl p-6"
          >
            <p className="text-gray-300 italic mb-4">
              "The performance is amazing! I can run all my demanding
              applications without any lag."
            </p>
            <div className="flex items-center">
              <Image
                src="https://placehold.co/200x200/0F172A/FFFFFF/png?text=Customer+3"
                alt="Customer 3"
                width={50}
                height={50}
                className="rounded-full mr-3"
              />
              <div>
                <h4 className="text-white font-semibold">David Lee</h4>
                <p className="text-gray-400 text-sm">Software Developer</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface CTASectionProps {}

function CTASection({}: CTASectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };
  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-blue-900 to-purple-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-pink-500/10 to-orange-500/10 blur-3xl" />
      <div className="container relative z-10 text-center">
        <motion.h2
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-8"
        >
          Ready to Build Your Dream Laptop?
        </motion.h2>
        <motion.p className="text-gray-300 text-lg mb-8">
          Explore our modular components and create a laptop that's perfectly
          tailored to your needs.
        </motion.p>
        <motion.div>
          <Link
            href="/products"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-full transition-colors duration-300 shadow-md"
          >
            Start Customizing <ChevronRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="bg-black text-white font-inter">
      <HeroSection
        title="The Future of Laptops is Modular"
        subtitle="Create a personalized computing experience with our innovative modular laptops."
      />
      <FeaturesGrid />
      <BenefitsSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}