'use client';

import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { portfolioData } from '@/data/portfolio';
import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

// ⚠️ Ganti 3 nilai ini dengan dari dashboard EmailJS Anda
const EMAILJS_SERVICE_ID = 'service_tj6vog5';
const EMAILJS_TEMPLATE_ID = 'template_6a4p515';
const EMAILJS_PUBLIC_KEY = 'deKSgYGqKNVn0ArNA';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const { t } = useTranslation();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus('loading');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      formRef.current.reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            {t.contact.heading}
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
            {t.contact.subtitle}
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <motion.a
                href={`mailto:${portfolioData.personal.email}`}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Mail className="text-blue-500" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t.contact.email}</p>
                  <p className="font-semibold text-gray-800 dark:text-gray-200">
                    {portfolioData.personal.email}
                  </p>
                </div>
              </motion.a>

              <motion.a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                  <Github className="text-gray-700 dark:text-gray-300" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t.contact.github}</p>
                  <p className="font-semibold text-gray-800 dark:text-gray-200">
                    @{portfolioData.personal.github.split('/').pop()}
                  </p>
                </div>
              </motion.a>

              <motion.a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Linkedin className="text-blue-500" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t.contact.linkedin}</p>
                  <p className="font-semibold text-gray-800 dark:text-gray-200">
                    M. Rizaldy Rahmadhan Prapdiansyah
                  </p>
                </div>
              </motion.a>
            </div>

            {/* Contact Form */}
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="from_name"
                  placeholder={t.contact.formName}
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  required
                  disabled={status === 'loading'}
                />
              </div>
              <div>
                <input
                  type="email"
                  name="from_email"
                  placeholder={t.contact.formEmail}
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  required
                  disabled={status === 'loading'}
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder={t.contact.formMessage}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                  required
                  disabled={status === 'loading'}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all
                  ${status === 'success'
                    ? 'bg-green-500 text-white cursor-default'
                    : status === 'error'
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg hover:scale-105'
                  }`}
              >
                {status === 'loading' && <Loader2 size={20} className="animate-spin" />}
                {status === 'success' && <CheckCircle size={20} />}
                {status === 'error' && <XCircle size={20} />}
                {status === 'idle' && <Send size={20} />}

                <span>
                  {status === 'loading' && 'Sending...'}
                  {status === 'success' && 'Message Sent! ✅'}
                  {status === 'error' && 'Failed. Try Again'}
                  {status === 'idle' && t.contact.formSubmit}
                </span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
