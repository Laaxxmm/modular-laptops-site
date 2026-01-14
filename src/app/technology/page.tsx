"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Menu, X, ChevronRight, ArrowLeft, ArrowUpRight, User, Users, Mail, Phone, MapPin, Globe, Star, Zap, Activity, BarChart, PieChart, Shield, Lock, Unlock, Eye, Search, Home, Settings, FileText, Play, Pause, Calendar, Clock, CreditCard, DollarSign, ShoppingCart, Tag, Filter, Grid, List, Layout, Box, Layers, Monitor, Smartphone, Briefcase, Award, PenTool, Book, BookOpen, GraduationCap, Lightbulb, Heart, ThumbsUp, Smile, Frown, MessageCircle, Share2 } from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
}

function HeroSection({ title, subtitle }: HeroSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <Image
        src="https://placehold.co/1920x1080/0F172A/FFFFFF/png?text=Hero+Background"
        alt="Hero background"
        fill
        className="object-cover absolute inset-0 -z-10"
      />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-white text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight mb-4 bg-gradient-to-r from-purple-400 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
            {title}
          </h1>
          <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)]">{subtitle}</p>
        </motion.div>
      </div>
    </section>
  );
}

interface ModularDesignExplanationProps {
  title: string;
  description: string;
}

function ModularDesignExplanation({ title, description }: ModularDesignExplanationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-white text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-4">
              {title}
            </h2>
            <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)]">
              {description}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="https://placehold.co/600x400/0F172A/3B82F6/png?text=Modular+Design"
              alt="Modular Design"
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface MaterialsUsedProps {
  title: string;
  description: string;
}

function MaterialsUsed({ title, description }: MaterialsUsedProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="https://placehold.co/600x400/0F172A/10B981/png?text=Sustainable+Materials"
              alt="Sustainable Materials"
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-white text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-4">
              {title}
            </h2>
            <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)]">
              {description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface InnovationProcessProps {
  title: string;
  description: string;
}

function InnovationProcess({ title, description }: InnovationProcessProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-white text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-4">
              {title}
            </h2>
            <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)]">
              {description}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="https://placehold.co/600x400/0F172A/6366F1/png?text=Innovation+Process"
              alt="Innovation Process"
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface SustainabilityProps {
  title: string;
  description: string;
}

function Sustainability({ title, description }: SustainabilityProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="https://placehold.co/600x400/0F172A/3B82F6/png?text=Sustainability"
              alt="Sustainability"
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-white text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-4">
              {title}
            </h2>
            <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)]">
              {description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface FutureDevelopmentsProps {
  title: string;
  description: string;
}

function FutureDevelopments({ title, description }: FutureDevelopmentsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-white text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-4">
              {title}
            </h2>
            <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)]">
              {description}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="https://placehold.co/600x400/0F172A/10B981/png?text=Future+Developments"
              alt="Future Developments"
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="bg-gray-900 text-white font-inter">
      <HeroSection
        title="The Technology Behind Modularity"
        subtitle="Explore the innovative engineering and design that makes our modular laptops unique."
      />
      <ModularDesignExplanation
        title="Modular Design Explained"
        description="Our laptops are built with interchangeable modules, allowing you to customize and upgrade components as needed. This extends the lifespan of your device and reduces electronic waste."
      />
      <MaterialsUsed
        title="Sustainable Materials"
        description="We prioritize using eco-friendly and durable materials in our laptops. From recycled aluminum to bio-based plastics, we're committed to sustainability."
      />
      <InnovationProcess
        title="The Innovation Process"
        description="Our team is constantly pushing the boundaries of laptop technology. We're dedicated to creating innovative solutions that enhance performance and user experience."
      />
      <Sustainability
        title="Sustainability Commitment"
        description="We are committed to reducing our environmental impact through sustainable design, responsible manufacturing, and end-of-life recycling programs."
      />
      <FutureDevelopments
        title="Future Developments"
        description="We're working on exciting new modules and features to further enhance the modularity and functionality of our laptops. Stay tuned for updates!"
      />
    </div>
  );
}