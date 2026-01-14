"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  User,
  Users,
  Mail,
  Phone,
  MapPin,
  Globe,
  Star,
  Zap,
  Activity,
  BarChart,
  PieChart,
  Shield,
  Lock,
  Unlock,
  Eye,
  Search,
  Home,
  Settings,
  FileText,
  Play,
  Pause,
  Calendar,
  Clock,
  CreditCard,
  DollarSign,
  ShoppingCart,
  Tag,
  Filter,
  Grid,
  List,
  Layout,
  Box,
  Layers,
  Monitor,
  Smartphone,
  Briefcase,
  Award,
  PenTool,
  Book,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Heart,
  ThumbsUp,
  Smile,
  Frown,
  MessageCircle,
  Share2,
} from "lucide-react";

interface ModuleCategoriesProps {
  categories: { id: number; name: string }[];
  onSelectCategory: (categoryId: number) => void;
  selectedCategoryId: number | null;
}

const ModuleCategories: React.FC<ModuleCategoriesProps> = ({ categories, onSelectCategory, selectedCategoryId }) => {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {categories.map((category) => (
        <button
          key={category.id}
          className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-full shadow-2xl px-6 py-3 text-white hover:bg-blue-500 transition-colors duration-300 ${
            selectedCategoryId === category.id ? "bg-blue-500" : ""
          }`}
          onClick={() => onSelectCategory(category.id)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};

interface IndividualModuleDetailsProps {
  module: {
    id: number;
    name: string;
    description: string;
    image: string;
  };
}

const IndividualModuleDetails: React.FC<IndividualModuleDetailsProps> = ({ module }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-4">{module.name}</h2>
        <p className="text-gray-300">{module.description}</p>
      </div>
      <div className="overflow-hidden rounded-2xl">
        <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
          <Image
            src={module.image}
            alt={module.name}
            width={600}
            height={400}
            className="object-cover"
          />
        </motion.div>
      </div>
    </div>
  );
};

interface SpecificationsTableProps {
  specifications: { name: string; value: string }[];
}

const SpecificationsTable: React.FC<SpecificationsTableProps> = ({ specifications }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-700">
        <thead>
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Specification
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Value
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {specifications.map((spec, index) => (
            <tr key={index}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{spec.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{spec.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

interface CompatibilityInfoProps {
  compatibility: string;
}

const CompatibilityInfo: React.FC<CompatibilityInfoProps> = ({ compatibility }) => {
  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
      <h3 className="text-xl font-semibold text-white mb-2">Compatibility</h3>
      <p className="text-gray-300">{compatibility}</p>
    </div>
  );
};

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4">
      <button
        className="flex items-center justify-between w-full py-3 px-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl text-white font-semibold hover:bg-blue-500 transition-colors duration-300"
        onClick={() => setIsOpen(!isOpen)}
      >
        {question}
        <ChevronRight className={`h-6 w-6 transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="py-2 px-4 bg-gray-900/50 rounded-xl mt-2 text-gray-300"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface FAQProps {
  faqs: { question: string; answer: string }[];
}

const FAQ: React.FC<FAQProps> = ({ faqs }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-6">Frequently Asked Questions</h2>
      {faqs.map((faq, index) => (
        <FAQItem key={index} question={faq.question} answer={faq.answer} />
      ))}
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] tracking-tight mb-4">
          Explore Our Modules
        </h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">
          Customize your laptop to fit your unique needs.
        </p>
      </div>
      <div className="absolute inset-0">
        <Image
          src="https://placehold.co/1920x1080/0a0a0a/00FFCC/png?text=Modules+Hero"
          alt="Hero background"
          fill
          className="object-cover opacity-50"
        />
      </div>
    </section>
  );
};

const ModulesSection = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  const modules = [
    {
      id: 1,
      categoryId: 1,
      name: "CPU Module",
      description: "High-performance CPU module for demanding tasks.",
      image: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=CPU+Module",
      specifications: [
        { name: "Clock Speed", value: "3.5 GHz" },
        { name: "Cores", value: "8" },
      ],
      compatibility: "Compatible with all motherboard modules.",
      faqs: [
        { question: "What is the warranty?", answer: "2 years." },
        { question: "Can I upgrade later?", answer: "Yes, you can." },
      ],
    },
    {
      id: 2,
      categoryId: 1,
      name: "GPU Module",
      description: "Dedicated graphics module for gaming and content creation.",
      image: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=GPU+Module",
      specifications: [
        { name: "Memory", value: "8GB" },
        { name: "Type", value: "GDDR6" },
      ],
      compatibility: "Compatible with all motherboard modules.",
      faqs: [
        { question: "What is the warranty?", answer: "2 years." },
        { question: "Can I upgrade later?", answer: "Yes, you can." },
      ],
    },
    {
      id: 3,
      categoryId: 2,
      name: "RAM Module",
      description: "High-speed RAM module for improved multitasking.",
      image: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=RAM+Module",
      specifications: [
        { name: "Capacity", value: "32GB" },
        { name: "Speed", value: "3200MHz" },
      ],
      compatibility: "Compatible with all motherboard modules.",
      faqs: [
        { question: "What is the warranty?", answer: "2 years." },
        { question: "Can I upgrade later?", answer: "Yes, you can." },
      ],
    },
  ];

  const categories = [
    { id: 1, name: "Processors" },
    { id: 2, name: "Memory" },
  ];

  const filteredModules = selectedCategoryId
    ? modules.filter((module) => module.categoryId === selectedCategoryId)
    : modules;

  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ModuleCategories
          categories={categories}
          onSelectCategory={setSelectedCategoryId}
          selectedCategoryId={selectedCategoryId}
        />

        {filteredModules.map((module) => (
          <div key={module.id} className="mt-16">
            <IndividualModuleDetails module={module} />
            <div className="mt-8">
              <SpecificationsTable specifications={module.specifications} />
            </div>
            <div className="mt-8">
              <CompatibilityInfo compatibility={module.compatibility} />
            </div>
            <div className="mt-8">
              <FAQ faqs={module.faqs} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Page = () => {
  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <HeroSection />
      <ModulesSection />
    </div>
  );
};

export default Page;