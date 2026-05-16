"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { Send, Phone, Mail, MapPin } from "lucide-react"
import { useDarkMode } from "@/contexts/dark-mode-context"
import GalaxyRoomCanvas from "@/components/galaxy-room-canvas"
import { useEffect, useState, FormEvent } from "react"
import { cn } from "@/lib/utils"
import { ContactCard } from "@/components/contact-card"
import { useTranslations } from "next-intl"

export default function ContactPage() {
  const { isDarkMode } = useDarkMode()
  const t = useTranslations("contactPage")
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  })

  useEffect(() => setMounted(true), [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    
    // Format the WhatsApp message
    const phoneNumber = "6281234567890" // You can replace with actual WA number
    const text = `Name: ${formData.name}%0AEmail: ${formData.email}%0ASubject: ${formData.subject}%0AMessage: ${formData.message}`
    
    const waUrl = `https://wa.me/${phoneNumber}?text=${text}`
    window.open(waUrl, "_blank")
  }

  if (!mounted) return null

  return (
    <>
      <Header />
      <main className="relative overflow-hidden pt-24 min-h-screen pb-20">
        {/* Fixed Background */}
        <div
          className="fixed inset-0 -z-20 transition-colors duration-500"
          style={{
            background: isDarkMode
              ? "radial-gradient(ellipse 90% 80% at 50% 20%, #0d0b2e 0%, #060418 45%, #020108 100%)"
              : "radial-gradient(ellipse 90% 80% at 50% 20%, #f5f3ff 0%, #faf9ff 50%, #ffffff 100%)",
          }}
        />
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <GalaxyRoomCanvas isDark={isDarkMode} className="opacity-100" mouseParallax={true} />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: isDarkMode ? "rgba(2,1,8,0.42)" : "rgba(255,255,255,0.45)",
            }}
          />
        </div>

        <section className="py-20 px-6 md:px-10 lg:px-16 relative z-10">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <ContactCard
                title={t("title")}
                description={t("description")}
                contactInfo={[
                  { icon: Phone, label: t("info.phone"), value: "+62 812-3456-7890" },
                  { icon: Mail, label: t("info.email"), value: "hello@lambordi.com" },
                  { icon: MapPin, label: t("info.location"), value: "Jakarta, Indonesia" }
                ]}
                className={cn(
                  "rounded-[2rem] border backdrop-blur-md shadow-2xl relative overflow-hidden text-foreground",
                  isDarkMode 
                    ? "bg-[#0a0a1a]/40 border-white/10" 
                    : "bg-white/50 border-black/5"
                )}
                formSectionClassName={cn(
                  isDarkMode 
                    ? "bg-[#0a0a1a]/60 border-white/10" 
                    : "bg-white/70 border-black/5"
                )}
              >
                <form 
                  onSubmit={handleSubmit}
                  className="w-full"
                >
                  <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none" />
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2 relative z-10">
                      <label htmlFor="name" className="text-sm font-medium text-foreground/80 pl-1">{t("form.nameLabel")}</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className={cn(
                          "w-full px-5 py-4 rounded-2xl outline-none transition-all duration-300 font-medium",
                          isDarkMode 
                            ? "bg-white/5 border border-white/10 focus:border-primary focus:bg-white/10 text-white placeholder:text-white/30" 
                            : "bg-black/5 border border-black/10 focus:border-primary focus:bg-white/50 text-black placeholder:text-black/30"
                        )}
                        placeholder={t("form.namePlaceholder")}
                      />
                    </div>
                    
                    <div className="space-y-2 relative z-10">
                      <label htmlFor="email" className="text-sm font-medium text-foreground/80 pl-1">{t("form.emailLabel")}</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={cn(
                          "w-full px-5 py-4 rounded-2xl outline-none transition-all duration-300 font-medium",
                          isDarkMode 
                            ? "bg-white/5 border border-white/10 focus:border-primary focus:bg-white/10 text-white placeholder:text-white/30" 
                            : "bg-black/5 border border-black/10 focus:border-primary focus:bg-white/50 text-black placeholder:text-black/30"
                        )}
                        placeholder={t("form.emailPlaceholder")}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 mb-6 relative z-10">
                    <label htmlFor="subject" className="text-sm font-medium text-foreground/80 pl-1">{t("form.subjectLabel")}</label>
                    <input 
                      type="text" 
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className={cn(
                        "w-full px-5 py-4 rounded-2xl outline-none transition-all duration-300 font-medium",
                        isDarkMode 
                          ? "bg-white/5 border border-white/10 focus:border-primary focus:bg-white/10 text-white placeholder:text-white/30" 
                          : "bg-black/5 border border-black/10 focus:border-primary focus:bg-white/50 text-black placeholder:text-black/30"
                      )}
                      placeholder={t("form.subjectPlaceholder")}
                    />
                  </div>

                  <div className="space-y-2 mb-8 relative z-10">
                    <label htmlFor="message" className="text-sm font-medium text-foreground/80 pl-1">{t("form.messageLabel")}</label>
                    <textarea 
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={cn(
                        "w-full px-5 py-4 rounded-2xl outline-none transition-all duration-300 font-medium resize-none",
                        isDarkMode 
                          ? "bg-white/5 border border-white/10 focus:border-primary focus:bg-white/10 text-white placeholder:text-white/30" 
                          : "bg-black/5 border border-black/10 focus:border-primary focus:bg-white/50 text-black placeholder:text-black/30"
                      )}
                      placeholder={t("form.messagePlaceholder")}
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full relative group overflow-hidden rounded-full p-[1px] z-10"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className={cn(
                      "relative flex items-center justify-center gap-3 px-8 py-4 rounded-full transition-all duration-300",
                      isDarkMode ? "bg-[#0a0a1a] hover:bg-[#0a0a1a]/80" : "bg-white hover:bg-white/90"
                    )}>
                      <span className="font-bold text-foreground">{t("form.submitButton")}</span>
                      <Send className="w-5 h-5 text-foreground group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </div>
                  </button>
                </form>
              </ContactCard>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
