"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

interface ContactFormProps { }

const ContactForm: React.FC<ContactFormProps> = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Implement your form submission logic here (e.g., sending data to an API)
    console.log("Form submitted:", formState);
    // Reset the form after submission
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <h3 className="text-2xl font-semibold text-white mb-6">Send us a message</h3>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-gray-300 text-sm font-medium mb-2">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formState.name}
            onChange={handleChange}
            className="shadow-sm bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            placeholder="John Doe"
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-gray-300 text-sm font-medium mb-2">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formState.email}
            onChange={handleChange}
            className="shadow-sm bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            placeholder="john.doe@example.com"
            required
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-gray-300 text-sm font-medium mb-2">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formState.message}
            onChange={handleChange}
            className="block p-2.5 w-full text-sm bg-gray-700 border border-gray-600 text-white rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
            placeholder="Write your message here..."
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="py-3 px-5 text-sm font-medium text-center text-white rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-blue-800"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
};

interface ContactInfoProps { }

const ContactInfo: React.FC<ContactInfoProps> = () => {
  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      <div className="flex items-center space-x-4">
        <Mail size={24} className="text-blue-400" />
        <a href="mailto:info@modularlaptops.com" className="text-gray-300 hover:text-white transition-colors">
          info@modularlaptops.com
        </a>
      </div>
      <div className="flex items-center space-x-4">
        <Phone size={24} className="text-blue-400" />
        <a href="tel:+15551234567" className="text-gray-300 hover:text-white transition-colors">
          +1 (555) 123-4567
        </a>
      </div>
      <div className="flex items-start space-x-4">
        <MapPin size={24} className="text-blue-400 mt-1" />
        <p className="text-gray-300">
          123 Innovation Drive
          <br />
          Tech City, CA 91234
        </p>
      </div>
      <div className="flex items-center space-x-4">
        <Globe size={24} className="text-blue-400" />
        <a href="#" className="text-gray-300 hover:text-white transition-colors">
          www.modularlaptops.com
        </a>
      </div>
    </motion.div>
  );
};

const Page = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div className="bg-black text-white min-h-screen">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />

      <section className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="md:order-2">
            <Image
              src="https://placehold.co/600x800/0a0a0a/3D5AFE/png?text=Contact+Us"
              alt="Contact illustration"
              width={600}
              height={800}
              className="rounded-2xl shadow-2xl object-cover"
            />
          </div>
          <div className="md:order-1">
            <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.9] tracking-tight mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              Get in Touch
            </h1>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 mb-8">
              We're here to help! Whether you have questions about our modular laptops, need assistance with an order, or just want to learn more, feel free to reach out.
            </p>
            <ContactInfo />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-gray-900/50">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;