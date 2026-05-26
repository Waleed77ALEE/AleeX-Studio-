import React, { useState } from 'react';
import { X, Shield, BookOpen, AlertTriangle, MessageSquare, Send, CheckCircle, Smartphone } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'contact' | null;
  onClose: () => void;
  isDarkMode: boolean;
}

export default function LegalModal({ type, onClose, isDarkMode }: LegalModalProps) {
  const [formSent, setFormSent] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketEmail, setTicketEmail] = useState('');

  if (!type) return null;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketEmail.trim() || !ticketMessage.trim()) return;
    
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setTicketSubject('');
      setTicketMessage('');
      setTicketEmail('');
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
      />
      
      {/* Content wrapper */}
      <div className={`relative w-full max-w-2xl rounded-2xl border p-6 md:p-8 shadow-2xl transition-all ${
        isDarkMode ? 'bg-[#0D0D10] border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        {/* Close Button */}
        <button 
          onClick={onClose}
          className={`absolute top-4 right-4 p-1.5 rounded-lg border transition-colors cursor-pointer ${
            isDarkMode ? 'border-white/5 hover:bg-white/5 text-slate-400 hover:text-white' : 'border-slate-250 hover:bg-slate-100 text-slate-500 hover:text-slate-800'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal headers based on type */}
        {type === 'privacy' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl font-sans">Privacy Policy</h3>
                <p className="text-slate-400 text-xs">Last updated May 2026</p>
              </div>
            </div>
            
            <div className={`space-y-4 text-xs leading-relaxed max-h-96 overflow-y-auto pr-2 scrollbar-thin ${
              isDarkMode ? 'text-slate-300' : 'text-slate-600'
            }`}>
              <p>
                At <strong>AleeX Studio</strong>, we prioritize the confidentiality of your intellectual property and sound designs above all else. This privacy policy describes how your uploaded content, account data, and processing states are securely handled.
              </p>
              <h4 className="font-bold text-sm text-cyan-400">1. Instant Audio Discard Guarantee</h4>
              <p>
                Files uploaded to our cloud-based separation servers are processed on high-performance GPUs and held only transiently. Once your finished WAV, FLAC, or MP3 stems are downloaded, the raw cache on our servers is permanently deleted automatically within 24 hours. Your audio is never fed to training models or shared with third parties.
              </p>
              <h4 className="font-bold text-sm text-cyan-400">2. Personal Account Telemetry</h4>
              <p>
                We only collect basic registration data (email profile details) to track subscription tiers, compute minutes logs, and manage download history.
              </p>
              <h4 className="font-bold text-sm text-cyan-400">3. Safe Cookies & Storage</h4>
              <p>
                We utilize minimal local storage properties (key-value structures) to preserve your workspace configurations, volume, sliders, and audio engine presets of choice.
              </p>
            </div>
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl font-sans">Terms & Licensing</h3>
                <p className="text-slate-400 text-xs">Last updated May 2026</p>
              </div>
            </div>

            <div className={`space-y-4 text-xs leading-relaxed max-h-96 overflow-y-auto pr-2 scrollbar-thin ${
              isDarkMode ? 'text-slate-300' : 'text-slate-600'
            }`}>
              <p>
                Thank you for using the platform. Welcome to the advanced cloud-based AI audio separation tools under these binding system terms:
              </p>
              <h4 className="font-bold text-sm text-indigo-400">1. Licensing Ownership & Rights</h4>
              <p>
                You retain complete, exclusive, and uncompromised intellectual property ownership rights to all source files uploaded and stems outputted. If you split copyrighted material (such as commercial tracks), it is your sole responsibility to acquire appropriate sample clearance licenses from master-rights holders prior to public distribution or commercialization.
              </p>
              <h4 className="font-bold text-sm text-indigo-400">2. Acceptable Platform Abuse Policy</h4>
              <p>
                You represent and warrant that you will not load bot processes or script continuous scraping of our cloud APIs to bypass our computation metrics models.
              </p>
              <h4 className="font-bold text-sm text-indigo-400">3. Service Allocation Slates</h4>
              <p>
                AleeX Studio is provided &quot;as is&quot;. Free tier minutes can suffer latency variations pending active GPU loads. We do not guarantee continuous perfect up-time under catastrophic network situations.
              </p>
            </div>
          </div>
        )}

        {type === 'contact' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-fuchsia-500/10 rounded-xl text-fuchsia-400">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl font-sans">Submit Support Ticket</h3>
                <p className="text-slate-400 text-xs">AleeX Tech-Ops team resolves most enquiries in under 4 hours</p>
              </div>
            </div>

            {!formSent ? (
              <form onSubmit={handleContactSubmit} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Your Registered Email
                  </label>
                  <input
                    type="email"
                    required
                    value={ticketEmail}
                    onChange={(e) => setTicketEmail(e.target.value)}
                    placeholder="name@creator.com"
                    className={`w-full px-3 py-2 text-xs rounded-xl focus:outline-hidden border ${
                      isDarkMode 
                        ? 'bg-[#141418] border-white/10 text-white placeholder-slate-500 focus:border-fuchsia-500' 
                        : 'bg-white border-slate-200 text-slate-950 placeholder-slate-400 focus:border-indigo-500'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Ticket Subject / Query Category
                  </label>
                  <input
                    type="text"
                    required
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="e.g. Multi-stem download latency or custom billing details"
                    className={`w-full px-3 py-2 text-xs rounded-xl focus:outline-hidden border ${
                      isDarkMode 
                        ? 'bg-[#141418] border-white/10 text-white placeholder-slate-500 focus:border-fuchsia-500' 
                        : 'bg-white border-slate-200 text-slate-950 placeholder-slate-400 focus:border-indigo-500'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Detailed Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    placeholder="Describe your audio issue, specific file formats, or feature requests..."
                    className={`w-full p-3 text-xs rounded-xl focus:outline-hidden border resize-none ${
                      isDarkMode 
                        ? 'bg-[#141418] border-white/10 text-white placeholder-slate-500 focus:border-fuchsia-500' 
                        : 'bg-white border-slate-200 text-slate-950 placeholder-slate-400 focus:border-indigo-500'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-fuchsia-500 to-indigo-500 hover:opacity-95 text-white font-bold text-xs rounded-xl transition-all shadow-lg shadow-indigo-500/20 active:scale-[0.98] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Submit Support Ticket
                </button>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4">
                <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto animate-pulse" />
                <div>
                  <h4 className="font-extrabold text-lg text-emerald-450">Ticket Successfully Dispatched</h4>
                  <p className="text-slate-400 text-xs px-6 mt-1">
                    An engineer has been assigned. Check your email inbox shortly for a confirmation and live chat link. Reference code: AX-{Math.floor(100000 + Math.random() * 900000)}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
