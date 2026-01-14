"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Mail,
  User,
  ChevronRight,
  BookOpen,
  MessageCircle,
  Phone,
  Home,
  Shield,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4">
      <button
        className="flex items-center justify-between w-full py-3 px-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-medium">{question}</span>
        <ChevronRight className={`h-6 w-6 transition-transform ${isOpen ? "rotate-90" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="py-2 px-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-b-2xl overflow-hidden"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface TroubleshootingStepProps {
  step: number;
  description: string;
}

const TroubleshootingStep: React.FC<TroubleshootingStepProps> = ({ step, description }) => {
  return (
    <div className="flex items-start space-x-4 mb-4">
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-600 text-white font-bold">
        {step}
      </div>
      <p className="text-gray-300">{description}</p>
    </div>
  );
};

interface ContactFormProps {}

const ContactForm: React.FC<ContactFormProps> = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted", { name, email, message });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-300">
          Name
        </label>
        <input
          type="text"
          id="name"
          className="mt-1 block w-full rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-200"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-300">
          Email
        </label>
        <input
          type="email"
          id="email"
          className="mt-1 block w-full rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-200"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-300">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          className="mt-1 block w-full rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-200"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center rounded-2xl border border-transparent bg-purple-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
      >
        Send Message
      </button>
    </form>
  );
};

const WarrantyInformation: React.FC = () => {
  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
      <h3 className="text-xl font-semibold text-gray-200 mb-4">Warranty Information</h3>
      <p className="text-gray-300">
        Our laptops come with a standard 2-year warranty covering manufacturing defects and hardware
        malfunctions. For more details, please refer to our warranty policy document.
      </p>
      <Link href="/warranty-policy" className="text-blue-400 hover:text-blue-300">
        View Full Warranty Policy <ArrowRight size={16} />
      </Link>
    </div>
  );
};

const ReturnPolicy: React.FC = () => {
  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
      <h3 className="text-xl font-semibold text-gray-200 mb-4">Return Policy</h3>
      <p className="text-gray-300">
        We offer a 30-day return policy for all laptops purchased directly from our website. If you are
        not satisfied with your purchase, you can return it for a full refund.
      </p>
      <Link href="/return-policy" className="text-blue-400 hover:text-blue-300">
        View Full Return Policy <ArrowRight size={16} />
      </Link>
    </div>
  );
};

interface PageProps {}

const Page: React.FC<PageProps> = () => {
  const faqData = [
    {
      question: "What is a modular laptop?",
      answer:
        "A modular laptop is designed with easily replaceable and upgradeable components, allowing users to customize and extend the lifespan of their device.",
    },
    {
      question: "How do I upgrade my laptop?",
      answer:
        "Upgrading your laptop is simple. Refer to our upgrade guides or contact our support team for assistance.",
    },
    {
      question: "What if my laptop has a hardware issue?",
      answer:
        "If you encounter a hardware issue, please contact our support team. We offer troubleshooting assistance and warranty services.",
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen py-24 md:py-32">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px]" />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
        >
          <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold tracking-tight leading-[0.9] mb-8 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            Support
          </h1>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 mb-12">
            We're here to help! Find answers to common questions, troubleshooting guides, and contact
            information below.
          </p>
        </motion.div>

        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.6, 0.05, -0.01, 0.9] }}
          >
            <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-semibold mb-6">Frequently Asked Questions</h2>
            {faqData.map((item, index) => (
              <FAQItem key={index} question={item.question} answer={item.answer} />
            ))}
          </motion.div>
        </section>

        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.6, 0.05, -0.01, 0.9] }}
          >
            <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-semibold mb-6">Troubleshooting</h2>
            <TroubleshootingStep
              step={1}
              description="Check the power adapter and ensure it is properly connected."
            />
            <TroubleshootingStep
              step={2}
              description="Restart your laptop and check for any software updates."
            />
            <TroubleshootingStep
              step={3}
              description="Visit our online troubleshooting guide for more solutions."
            />
            <Link href="/troubleshooting" className="text-blue-400 hover:text-blue-300">
              View Full Troubleshooting Guide <ArrowRight size={16} />
            </Link>
          </motion.div>
        </section>

        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.6, 0.05, -0.01, 0.9] }}
          >
            <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-semibold mb-6">Contact Us</h2>
            <ContactForm />
          </motion.div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
          >
            <WarrantyInformation />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: [0.6, 0.05, -0.01, 0.9] }}
          >
            <ReturnPolicy />
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default Page;