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
  Image as ImageIcon,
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

interface Module {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  compatibleWith: string[];
}

interface ModuleSelectionProps {
  modules: Module[];
  selectedModules: string[];
  onModuleSelect: (moduleId: string) => void;
}

const ModuleSelection: React.FC<ModuleSelectionProps> = ({ modules, selectedModules, onModuleSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {modules.map((module) => (
        <motion.div
          key={module.id}
          className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-4 cursor-pointer ${
            selectedModules.includes(module.id) ? "border-green-500" : ""
          }`}
          onClick={() => onModuleSelect(module.id)}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <div className="overflow-hidden rounded-2xl">
            <Image
              src={module.image}
              alt={module.name}
              width={600}
              height={400}
              className="object-cover"
            />
          </div>
          <h3 className="text-xl font-semibold mt-2 text-white">{module.name}</h3>
          <p className="text-gray-300">{module.description}</p>
          <p className="text-green-400 mt-2">${module.price}</p>
        </motion.div>
      ))}
    </div>
  );
};

interface CompatibilityCheckProps {
  selectedModules: string[];
  modules: Module[];
}

const CompatibilityCheck: React.FC<CompatibilityCheckProps> = ({ selectedModules, modules }) => {
  const [compatibility, setCompatibility] = useState<string[]>([]);

  useEffect(() => {
    if (selectedModules.length === 0) {
      setCompatibility([]);
      return;
    }

    const selectedModuleObjects = modules.filter((module) => selectedModules.includes(module.id));
    let compatible = true;

    for (let i = 0; i < selectedModuleObjects.length; i++) {
      for (let j = i + 1; j < selectedModuleObjects.length; j++) {
        const module1 = selectedModuleObjects[i];
        const module2 = selectedModuleObjects[j];

        if (module1.compatibleWith && module2.compatibleWith) {
          if (!module1.compatibleWith.includes(module2.id) || !module2.compatibleWith.includes(module1.id)) {
            compatible = false;
            setCompatibility([`Module ${module1.name} is not compatible with ${module2.name}`]);
            return;
          }
        }
      }
    }

    if (compatible) {
      setCompatibility(["All modules are compatible."]);
    } else {
      setCompatibility(["Some modules are not compatible."]);
    }
  }, [selectedModules, modules]);

  return (
    <div>
      <h2 className="text-2xl font-semibold text-white mb-4">Compatibility Check</h2>
      {compatibility.length > 0 ? (
        compatibility.map((message, index) => (
          <p key={index} className={message === "All modules are compatible." ? "text-green-500" : "text-red-500"}>
            {message}
          </p>
        ))
      ) : (
        <p className="text-gray-300">Select modules to check compatibility.</p>
      )}
    </div>
  );
};

interface PriceSummaryProps {
  selectedModules: string[];
  modules: Module[];
}

const PriceSummary: React.FC<PriceSummaryProps> = ({ selectedModules, modules }) => {
  const totalPrice = selectedModules.reduce((acc, moduleId) => {
    const module = modules.find((m) => m.id === moduleId);
    return module ? acc + module.price : acc;
  }, 0);

  return (
    <div>
      <h2 className="text-2xl font-semibold text-white mb-4">Price Summary</h2>
      <p className="text-gray-300">
        Selected Modules: {selectedModules.length}
      </p>
      <p className="text-green-400 text-xl font-semibold">Total Price: ${totalPrice}</p>
    </div>
  );
};

interface DesignPreviewProps {
  selectedModules: string[];
  modules: Module[];
}

const DesignPreview: React.FC<DesignPreviewProps> = ({ selectedModules, modules }) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-white mb-4">Design Preview</h2>
      <Image
        src="https://placehold.co/600x400/0a0a0a/FFFFFF/png?text=Laptop+Preview"
        alt="Laptop preview"
        width={600}
        height={400}
        className="rounded-lg"
      />
      <p className="text-gray-300 mt-2">Preview of your configured laptop.</p>
    </div>
  );
};

interface AddToCartProps {
  selectedModules: string[];
}

const AddToCart: React.FC<AddToCartProps> = ({ selectedModules }) => {
  return (
    <motion.button
      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-full hover:scale-105 transition-transform duration-300"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      Add to Cart ({selectedModules.length} modules)
    </motion.button>
  );
};

const HeroSection = () => {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] tracking-tight mb-4">
          Configure Your Dream Laptop
        </h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 mb-8">
          Customize your modular laptop to fit your exact needs. Choose from a wide range of components and create the perfect machine.
        </p>
      </div>
    </section>
  );
};

const Page = () => {
  const [selectedModules, setSelectedModules] = useState<string[]>([]);

  const modules: Module[] = [
    {
      id: "cpu",
      name: "CPU",
      description: "High-performance processor for demanding tasks.",
      price: 300,
      image: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=CPU",
      compatibleWith: ["ram", "motherboard"],
    },
    {
      id: "ram",
      name: "RAM",
      description: "Fast memory for smooth multitasking.",
      price: 150,
      image: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=RAM",
      compatibleWith: ["cpu", "motherboard"],
    },
    {
      id: "storage",
      name: "Storage",
      description: "High-speed SSD for fast storage.",
      price: 200,
      image: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=Storage",
      compatibleWith: ["motherboard"],
    },
    {
      id: "gpu",
      name: "GPU",
      description: "Dedicated graphics card for gaming and content creation.",
      price: 400,
      image: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=GPU",
      compatibleWith: ["motherboard", "powerSupply"],
    },
    {
      id: "motherboard",
      name: "Motherboard",
      description: "Connects all components together.",
      price: 250,
      image: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=Motherboard",
      compatibleWith: ["cpu", "ram", "storage", "gpu", "powerSupply"],
    },
    {
      id: "powerSupply",
      name: "Power Supply",
      description: "Provides power to all components.",
      price: 100,
      image: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=PowerSupply",
      compatibleWith: ["motherboard", "gpu"],
    },
  ];

  const handleModuleSelect = (moduleId: string) => {
    setSelectedModules((prevModules) => {
      if (prevModules.includes(moduleId)) {
        return prevModules.filter((id) => id !== moduleId);
      } else {
        return [...prevModules, moduleId];
      }
    });
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <HeroSection />
      <section className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-8">Select Your Modules</h2>
          <ModuleSelection modules={modules} selectedModules={selectedModules} onModuleSelect={handleModuleSelect} />
        </div>
      </section>
      <section className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CompatibilityCheck selectedModules={selectedModules} modules={modules} />
        </div>
      </section>
      <section className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PriceSummary selectedModules={selectedModules} modules={modules} />
        </div>
      </section>
      <section className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DesignPreview selectedModules={selectedModules} modules={modules} />
        </div>
      </section>
      <section className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AddToCart selectedModules={selectedModules} />
        </div>
      </section>
    </div>
  );
};

export default Page;