import React, { useEffect, useState } from "react";
import { MapPin, Phone, MessageSquare, Clock, Mail, ShieldCheck, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as any });
  }, []);

  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleLocalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formName.trim() && formMessage.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormName("");
        setFormEmail("");
        setFormMessage("");
      }, 4000);
    }
  };

  const handleWhatsAppDirect = () => {
    const msg = `Hi @Mandela Heritage Furnitures! I would like to enquire about visiting your showroom on Eastern Bypass, Ruiru, or discussing custom commissions...`;
    window.open(`https://wa.me/254701333358?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div id="contact-page" className="min-h-screen bg-[#fafbfc] pt-[110px] pb-16 px-4 md:px-6 text-left">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER BLOCK */}
        <div className="text-center mb-12">
          <span className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase block mb-2">
            VISIT THE SHOWROOM
          </span>
          <h1 className="font-serif font-semibold text-3xl md:text-4xl text-textDark">
            Contact Mandela Heritage Furnitures
          </h1>
          <p className="text-xs md:text-sm text-textMuted mt-2 max-w-xl mx-auto leading-relaxed">
            Have questions about customized orders, pricing, timber variants, or directions? Walk into our showroom today or send us a message layout!
          </p>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* TWO COLUMN INTERACTION PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 bg-white rounded-3xl p-5 md:p-8 border border-gray-100 shadow-xs mb-12">
          
          {/* COLUMN 1: DETAILED CONTACTS & HOURS */}
          <div className="space-y-8 flex flex-col justify-between">
            
            {/* Showroom Details card list */}
            <div className="space-y-6">
              <h2 className="font-serif font-bold text-lg md:text-xl text-textDark pb-2 border-b border-gray-100">
                Showroom Coordinates
              </h2>
              
              <div className="space-y-5">
                <div className="flex gap-3.5 items-start">
                  <div className="bg-primary/5 text-primary p-2.5 rounded-xl border border-primary/10 shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-sm text-textDark mb-0.5">Physical Showroom Location</h3>
                    <p className="text-xs text-textMuted leading-relaxed">
                      Along Eastern Bypass, Ruiru, Nairobi, Kenya. We have a prominent roadside yard showcasing solid mahogany chairs, tufted beds, and family sofas.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <div className="bg-primary/5 text-primary p-2.5 rounded-xl border border-primary/10 shrink-0">
                    <Phone size={19} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-sm text-textDark mb-0.5">Voice Showroom Support</h3>
                    <p className="text-xs text-textMuted leading-relaxed">
                      Speak directly to our floor manager: <a href="tel:0701333358" className="font-bold text-primary hover:underline">0701 333 358</a> or <a href="tel:0701333358" className="font-bold text-primary hover:underline">0701 333358</a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <div className="bg-primary/5 text-primary p-2.5 rounded-xl border border-primary/10 shrink-0">
                    <Mail size={19} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-sm text-textDark mb-0.5">Corporate Enquiries Email</h3>
                    <p className="text-xs text-textMuted">
                      sales@mandelaheritage.co.ke
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* OPENING HOURS DETAIL TABLE */}
            <div className="space-y-4">
              <h2 className="font-serif font-bold text-lg md:text-xl text-textDark pb-2 border-b border-gray-100 flex items-center gap-2">
                <Clock size={18} className="text-accent" />
                <span>Opening Hours</span>
              </h2>
              
              <div className="bg-neutral-50 rounded-2xl border border-gray-100 p-4 divide-y divide-gray-150">
                <div className="flex justify-between py-2 text-xs text-textDark font-medium">
                  <span className="font-serif font-bold">Monday – Saturday:</span>
                  <span className="font-mono">9:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between py-2 text-xs text-textDark font-medium">
                  <span className="font-serif font-bold">Sunday:</span>
                  <span>By Appointment Only</span>
                </div>
                <div className="flex justify-between py-2 text-xs text-textDark font-semibold">
                  <span className="font-serif font-bold">Public Holidays:</span>
                  <span className="text-accent">Open 10:00 AM – 4:00 PM</span>
                </div>
              </div>
            </div>

            {/* DIRECT WHATSAPP CHAT INITIATOR */}
            <div className="bg-blueLight/50 p-6 rounded-2xl border border-primary/10 flex flex-col sm:flex-row items-center gap-4">
              <div className="text-center sm:text-left flex-1">
                <h3 className="font-serif font-bold text-sm text-textDark mb-0.5">Prefer Instant Chatting?</h3>
                <p className="text-[11px] text-textMuted">Get wood samples photos, ongoing sales catalogs, and coordinates directly onto your WhatsApp.</p>
              </div>
              <button
                onClick={handleWhatsAppDirect}
                className="bg-waGreen hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-xl inline-flex items-center gap-2 shrink-0 cursor-pointer focus:outline-none"
                id="btn-contact-wa-direct"
              >
                <MessageSquare size={14} />
                <span>Chat live now</span>
              </button>
            </div>

          </div>

          {/* COLUMN 2: CUSTOMER ENQUIRY LOCAL ACTION FORM */}
          <div className="space-y-6">
            <h2 className="font-serif font-bold text-lg md:text-xl text-textDark pb-2 border-b border-gray-100">
              Submit an Enquiry
            </h2>

            {submitted ? (
              <div className="bg-emerald-50 text-waGreen border border-emerald-100 rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[320px]">
                <div className="bg-emerald-100 text-waGreen p-3 rounded-full mb-3 shadow-xs">
                  <CheckCircle size={32} />
                </div>
                <h3 className="font-serif font-bold text-base text-textDark mb-1">Enquiry Dispatched</h3>
                <p className="text-xs text-textMuted max-w-xs leading-relaxed">
                  Thank you! Your details have been submitted. For immediate quote approvals, we highly recommend utilizing our real-time WhatsApp triggers!
                </p>
              </div>
            ) : (
              <form onSubmit={handleLocalSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="input-contact-name" className="text-[10px] text-textMuted uppercase font-bold tracking-wider">
                      Your Name *
                    </label>
                    <input
                      id="input-contact-name"
                      type="text"
                      required
                      placeholder="e.g., Warren Salim"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-250 font-sans text-xs focus:outline-none focus:border-primary rounded-xl focus:bg-white bg-neutral-50"
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label htmlFor="input-contact-email" className="text-[10px] text-textMuted uppercase font-bold tracking-wider">
                      Email Address
                    </label>
                    <input
                      id="input-contact-email"
                      type="email"
                      placeholder="e.g., salim@example.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-250 font-sans text-xs focus:outline-none focus:border-primary rounded-xl focus:bg-white bg-neutral-50"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <label htmlFor="input-contact-message" className="text-[10px] text-textMuted uppercase font-bold tracking-wider">
                    Message / Custom Dimensions Specs *
                  </label>
                  <textarea
                    id="input-contact-message"
                    required
                    rows={5}
                    placeholder="Describe you desired style, wood, sizes, color or package details..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-250 font-sans text-xs focus:outline-none focus:border-primary rounded-xl focus:bg-white bg-neutral-50 resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-navy text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs focus:outline-none"
                  id="btn-contact-submit"
                >
                  <Send size={13} />
                  <span>Send Showroom Enquiry</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* MAP ROW BLOCK: GOOGLE MAPS INTERACTIVE GPS EMBED */}
        <div className="space-y-4 text-left">
          <h2 className="font-serif font-bold text-lg md:text-xl text-textDark pb-2 border-b border-gray-100 flex items-center gap-2">
            <MapPin size={18} className="text-primary" />
            <span>Interactive Road Showroom Map</span>
          </h2>
          <div className="rounded-3xl border border-gray-150 shadow-md overflow-hidden bg-white relative h-[380px] md:h-[450px]">
            {/* Real coordinates embed for Ruiru Eastern bypass / Mandela Heritage Furniture */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.776624956743!2d36.945899!3d-1.19696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f4007886a117b%3A0xe67fa8054044439c!2sMandela%20Heritage%20Furniture!5e0!3m2!1sen!2ske!4v1718826720456!5m2!1sen!2ske" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true}
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
              id="google-maps-iframe"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
