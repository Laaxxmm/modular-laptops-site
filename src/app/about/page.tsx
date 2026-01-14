"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, Mail, User, Users, Globe, Lightbulb, Heart, ThumbsUp, Share2, Award } from "lucide-react";

interface OurStoryProps { }

const OurStory: React.FC<OurStoryProps> = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="py-24 md:py-32 container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            Our Story: Revolutionizing Modular Computing
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Founded in 2024, Modular Laptops was born from a passion for sustainable technology and personalized user experiences. We saw a need for laptops that could adapt to evolving needs, reducing electronic waste and empowering users to create their ideal computing environment.
          </p>
          <p className="text-lg text-gray-300 mb-8">
            Our journey began with a small team of engineers and designers dedicated to creating a truly modular laptop. We believe in transparency, innovation, and a commitment to our customers.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl">
          <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
            <Image
              src="https://placehold.co/600x400/0F172A/6366F1/png?text=Our+Story"
              alt="Our Story"
              width={600}
              height={400}
              className="rounded-lg"
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

interface MissionVisionProps { }

const MissionVision: React.FC<MissionVisionProps> = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="py-24 md:py-32 container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
          <Lightbulb size={48} className="text-yellow-400 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Our Mission</h3>
          <p className="text-gray-300">
            To empower individuals with customizable and sustainable laptop solutions that adapt to their evolving needs.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
          <Globe size={48} className="text-blue-400 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Our Vision</h3>
          <p className="text-gray-300">
            To be the leading provider of modular laptops, driving innovation and sustainability in the technology industry.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
          <Heart size={48} className="text-red-400 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Our Values</h3>
          <p className="text-gray-300">
            Innovation, Sustainability, Customization, Transparency, and Customer Satisfaction.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

interface TeamMember {
  name: string;
  title: string;
  image: string;
}

interface TeamMembersProps {
  team: TeamMember[];
}

const TeamMembers: React.FC<TeamMembersProps> = ({ team }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="py-24 md:py-32 container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-12 text-center bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
        Meet Our Team
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {team.map((member, index) => (
          <motion.div
            key={index}
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="overflow-hidden rounded-full w-32 h-32 mx-auto mb-4">
              <Image
                src={member.image}
                alt={member.name}
                width={200}
                height={200}
                className="object-cover"
              />
            </div>
            <h3 className="text-lg font-semibold text-white">{member.name}</h3>
            <p className="text-gray-400">{member.title}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

interface ValuesProps { }

const Values: React.FC<ValuesProps> = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="py-24 md:py-32 container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-12 text-center bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
        Our Core Values
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
          <Award size={48} className="text-green-400 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Innovation</h3>
          <p className="text-gray-300">
            We constantly strive to develop cutting-edge solutions that redefine the laptop experience.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
          <Check size={48} className="text-green-400 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Sustainability</h3>
          <p className="text-gray-300">
            We are committed to reducing electronic waste through modular design and responsible manufacturing.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
          <Users size={48} className="text-green-400 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Customer Focus</h3>
          <p className="text-gray-300">
            We prioritize our customers' needs and strive to provide exceptional support and personalized solutions.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

interface SocialImpactProps { }

const SocialImpact: React.FC<SocialImpactProps> = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="py-24 md:py-32 container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            Our Social Impact
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            At Modular Laptops, we believe in using technology for good. We are committed to making a positive impact on the environment and society.
          </p>
          <ul className="list-disc pl-5 text-gray-300">
            <li>Reducing electronic waste through modular design.</li>
            <li>Partnering with organizations to promote digital literacy.</li>
            <li>Supporting sustainable manufacturing practices.</li>
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl order-1 lg:order-2">
          <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
            <Image
              src="https://placehold.co/600x400/0F172A/10B981/png?text=Social+Impact"
              alt="Social Impact"
              width={600}
              height={400}
              className="rounded-lg"
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

interface HeroProps { }

const Hero: React.FC<HeroProps> = () => {
  return (
    <div className="relative h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080/0F172A/6366F1/png?text=About+Us+Hero"
        alt="About Us Hero"
        fill
        className="object-cover absolute z-0"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <div className="container relative z-10 text-center">
        <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.9] text-white mb-4">
          About Modular Laptops
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          Learn more about our mission, vision, and the team behind the innovation.
        </p>
      </div>
    </div>
  );
};

const teamMembersData: TeamMember[] = [
  {
    name: "John Doe",
    title: "CEO",
    image: "https://placehold.co/200x200/0F172A/FFFFFF/png?text=John+Doe",
  },
  {
    name: "Jane Smith",
    title: "CTO",
    image: "https://placehold.co/200x200/0F172A/FFFFFF/png?text=Jane+Smith",
  },
  {
    name: "David Lee",
    title: "Head of Design",
    image: "https://placehold.co/200x200/0F172A/FFFFFF/png?text=David+Lee",
  },
  {
    name: "Emily Chen",
    title: "Marketing Director",
    image: "https://placehold.co/200x200/0F172A/FFFFFF/png?text=Emily+Chen",
  },
];

const Page: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Hero />
      <OurStory />
      <MissionVision />
      <TeamMembers team={teamMembersData} />
      <Values />
      <SocialImpact />
    </div>
  );
};

export default Page;