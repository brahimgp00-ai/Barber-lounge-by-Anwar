import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Clock, User, Phone, CheckCircle, Scissors, Sparkles, Star } from "lucide-react";

const BARBERS = [
  { id: "anwar", name: "Anwar (Senior Master Barber)", rating: "4.9", experience: "12 years" },
  { id: "mehdi", name: "Mehdi (Fade Expert)", rating: "4.8", experience: "8 years" },
  { id: "youssef", name: "Youssef (Beard Stylist & Pedicure)", rating: "4.8", experience: "7 years" },
];

const SERVICES = [
  { id: "haircut", name: "Haircut", duration: "45 min", price: "200 DH" },
  { id: "fade", name: "Skin Fade", duration: "45 min", price: "250 DH" },
  { id: "beard", name: "Beard Styling", duration: "30 min", price: "120 DH" },
  { id: "manicure", name: "Manicure & Pedicure", duration: "60 min", price: "300 DH" },
  { id: "grooming", name: "Grooming Deluxe Experience", duration: "90 min", price: "450 DH" },
];

const TIME_SLOTS = [
  "10:00 AM", "11:00 AM", "12:00 PM", "01:30 PM", "02:30 PM", 
  "03:30 PM", "04:30 PM", "05:30 PM", "06:30 PM", "07:30 PM", "08:30 PM"
];

export function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [service, setService] = useState(SERVICES[0].id);
  const [barber, setBarber] = useState(BARBERS[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [bookedDetails, setBookedDetails] = useState<any>(null);

  useEffect(() => {
    const handleOpen = (e: CustomEvent | any) => {
      const initialService = e.detail?.service;
      if (initialService) {
        const found = SERVICES.find(s => s.id === initialService || s.name.toLowerCase().includes(initialService.toLowerCase()));
        if (found) {
          setService(found.id);
        }
      }
      setIsOpen(true);
      setStep(1);
      setBookedDetails(null);
      // Set default date to tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setDate(tomorrow.toISOString().split("T")[0]);
    };

    window.addEventListener("open-booking" as any, handleOpen);
    return () => window.removeEventListener("open-booking" as any, handleOpen);
  }, []);

  const handleNext = () => {
    if (step === 1 && !date) {
      alert("Please select a date.");
      return;
    }
    if (step === 1 && !time) {
      alert("Please select a timeslot.");
      return;
    }
    setStep(prev => prev + 1);
  };

  const handlePrev = () => {
    setStep(prev => prev - 1);
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return alert("Please enter your name");
    if (!phone.trim()) return alert("Please enter your telephone number");

    const chosenService = SERVICES.find(s => s.id === service);
    const chosenBarber = BARBERS.find(b => b.id === barber);
    const confirmationCode = "BAL-" + Math.floor(100000 + Math.random() * 900000);

    const booking = {
      id: confirmationCode,
      serviceName: chosenService?.name,
      price: chosenService?.price,
      barberName: chosenBarber?.name,
      date,
      time,
      name,
      phone,
      notes,
    };

    // Store inside LocalStorage for mock persistent history!
    const existing = JSON.parse(localStorage.getItem("salon_bookings") || "[]");
    existing.push(booking);
    localStorage.setItem("salon_bookings", JSON.stringify(existing));

    setBookedDetails(booking);
    setStep(3);
  };

  const closeAndClear = () => {
    setIsOpen(false);
    setTimeout(() => {
      setStep(1);
      setService(SERVICES[0].id);
      setBarber(BARBERS[0].id);
      setTime("");
      setName("");
      setPhone("");
      setNotes("");
      setBookedDetails(null);
    }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Ambient Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAndClear}
            className="absolute inset-0 bg-[#000000]/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-[32px] sm:rounded-[40px] border border-[#D7E2EA]/20 bg-[#0C0C0C] text-[#D7E2EA] p-6 sm:p-8 md:p-10 shadow-2xl z-20"
          >
            {/* Close Button */}
            <button
              onClick={closeAndClear}
              className="absolute top-5 right-5 p-2 rounded-full border border-[#D7E2EA]/15 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/15 text-[#D7E2EA] transition-all cursor-pointer z-30"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing accents */}
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-[#B600A8]/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#7621B0]/10 rounded-full blur-[80px] pointer-events-none" />

            {/* Progress indicator */}
            {step < 3 && (
              <div className="flex items-center gap-2 mb-8 md:mb-10 text-[0.65rem] uppercase tracking-widest text-[#D7E2EA]/40 font-bold">
                <span className={step === 1 ? "text-[#D7E2EA]" : "text-[#D7E2EA]/40"}>01. Choose Service & Time</span>
                <span className="w-4 h-px bg-[#D7E2EA]/20" />
                <span className={step === 2 ? "text-[#D7E2EA]" : "text-[#D7E2EA]/40"}>02. Your Details</span>
              </div>
            )}

            {/* Step 1: Select Service, Barber & Date/Time */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#FFFFFF] flex items-center gap-2">
                    <Scissors className="w-5 h-5 text-[#B600A8]" />
                    Book Grooming Session
                  </h3>
                  <p className="text-sm text-[#D7E2EA]/60 mt-1">Select your preferred services at Rue Taha Hussein salon</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column: Offer / Service Selection */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-bold mb-3">Service</label>
                      <div className="space-y-2 max-h-[170px] overflow-y-auto pr-2 no-scrollbar border border-[#D7E2EA]/10 p-2 rounded-2xl bg-[#000]/30">
                        {SERVICES.map((s) => (
                          <div
                            key={s.id}
                            onClick={() => setService(s.id)}
                            className={`flex justify-between items-center px-4 py-2.5 rounded-lg cursor-pointer border text-xs transition-all ${
                              service === s.id
                                ? "bg-[#B600A8]/20 border-[#B600A8] text-white"
                                : "bg-[#D7E2EA]/5 border-transparent hover:bg-[#D7E2EA]/10"
                            }`}
                          >
                            <div>
                              <p className="font-semibold">{s.name}</p>
                              <span className="text-[10px] opacity-60">{s.duration}</span>
                            </div>
                            <span className="font-medium text-[#B600A8]">{s.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-bold mb-3">Select Barber</label>
                      <div className="space-y-2">
                        {BARBERS.map((b) => (
                          <div
                            key={b.id}
                            onClick={() => setBarber(b.id)}
                            className={`flex justify-between items-center px-4 py-2.5 rounded-xl cursor-pointer border text-xs transition-all ${
                              barber === b.id
                                        ? "bg-[#7621B0]/20 border-[#7621B0] text-white"
                                        : "bg-[#D7E2EA]/5 border-transparent hover:bg-[#D7E2EA]/10"
                            }`}
                          >
                            <div>
                              <p className="font-semibold">{b.name}</p>
                              <span className="text-[10px] opacity-60">Exp. {b.experience}</span>
                            </div>
                            <span className="flex items-center gap-1 text-[10px] bg-amber-500/10 text-amber-500 px-1.5 py-0.5 rounded">
                              <Star className="w-2.5 h-2.5 fill-current" />
                              {b.rating}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Date & Time Picker */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-bold mb-3">Choose Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D7E2EA]/40 pointer-events-none" />
                        <input
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          min={new Date().toISOString().split("T")[0]}
                          className="w-full bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 rounded-xl px-11 py-3 text-sm focus:outline-none focus:border-[#B600A8] transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-bold mb-2">Available Slots (Today/Tomorrow)</label>
                      <div className="grid grid-cols-3 gap-2 max-h-[140px] overflow-y-auto pr-1 no-scrollbar p-1.5 border border-[#D7E2EA]/10 rounded-2xl bg-[#000]/30">
                        {TIME_SLOTS.map((t) => (
                          <button
                            key={t}
                            onClick={() => setTime(t)}
                            className={`px-2 py-2 text-center rounded-lg text-[11px] font-medium transition-all ${
                              time === t
                                ? "bg-[#BE4C00] text-white font-bold"
                                : "bg-[#D7E2EA]/5 text-[#D7E2EA]/80 hover:bg-[#D7E2EA]/10"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-[#D7E2EA]/10">
                  <button
                    onClick={handleNext}
                    disabled={!time || !date}
                    className="bg-white hover:bg-[#D7E2EA] text-[#0C0C0C] px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Information and Submit */}
            {step === 2 && (
              <form onSubmit={handleBook} className="space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#FFFFFF] flex items-center gap-2">
                    <User className="w-5 h-5 text-[#B600A8]" />
                    Confirm Booking Details
                  </h3>
                  <p className="text-sm text-[#D7E2EA]/60 mt-1">Complete your registration to secure your seat</p>
                </div>

                {/* Review Brief */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="text-white/40">Selected Service:</span><span className="font-bold text-white uppercase">{SERVICES.find(s=>s.id === service)?.name}</span></div>
                  <div className="flex justify-between"><span className="text-white/40">Professional Barber:</span><span className="font-bold text-white uppercase">{BARBERS.find(b=>b.id === barber)?.name}</span></div>
                  <div className="flex justify-between"><span className="text-white/40">Appointment Time:</span><span className="font-bold text-white">{date} @ {time}</span></div>
                  <div className="flex justify-between border-t border-white/10 pt-1.5 mt-1 text-sm font-semibold text-[#B600A8]"><span>Price (Pay on spot):</span><span>{SERVICES.find(s=>s.id === service)?.price}</span></div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-bold mb-2">Your Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D7E2EA]/40 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Yassine Alaoui"
                        className="w-full bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 rounded-xl px-11 py-3 text-sm focus:outline-none focus:border-[#B600A8] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-bold mb-2">WhatsApp or Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D7E2EA]/40 pointer-events-none" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="06 12 34 56 78"
                        className="w-full bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 rounded-xl px-11 py-3 text-sm focus:outline-none focus:border-[#B600A8] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-bold mb-2">Special Notes/Preferred Style (Optional)</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., razor high skin fade, hot towel massage request..."
                      rows={2}
                      className="w-full bg-[#D7E2EA]/5 border border-[#D7E2EA]/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B600A8] transition-all"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-[#D7E2EA]/10">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="text-[#D7E2EA] opacity-60 hover:opacity-100 transition-opacity uppercase tracking-widest text-xs font-bold"
                  >
                    Back
                  </button>

                  <button
                    type="submit"
                    className="bg-white hover:bg-[#D7E2EA] text-[#0C0C0C] px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Success Confirmation Page */}
            {step === 3 && bookedDetails && (
              <div className="text-center py-8 space-y-6">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 mb-2"
                >
                  <CheckCircle className="w-10 h-10" />
                </motion.div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#FFFFFF]">Grooming Booked!</h3>
                  <p className="text-sm text-[#D7E2EA]/60 mt-1">We look forward to giving you the sharpest look in Casablanca</p>
                </div>

                {/* Aesthetic Ticket Card */}
                <div className="max-w-md mx-auto text-left rounded-3xl p-6 bg-gradient-to-br from-[#121212] to-[#1C1C1C] border border-white/10 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#B600A8]/20 rounded-full blur-2xl pointer-events-none" />
                  
                  {/* Decorative Scissors Logo background */}
                  <Scissors className="absolute -bottom-6 -right-6 w-32 h-32 text-white/[0.03] pointer-events-none rotate-45" />

                  <div className="border-b border-dashed border-white/10 pb-4 mb-4 font-mono text-[11px] flex justify-between uppercase">
                    <span className="text-white/40">Confirmation Ticket</span>
                    <span className="text-[#B600A8] font-bold">{bookedDetails.id}</span>
                  </div>

                  <div className="space-y-3 font-sans text-xs">
                    <div>
                      <span className="text-white/40 block uppercase text-[9px] tracking-widest font-bold">Client</span>
                      <span className="text-white font-medium capitalize">{bookedDetails.name}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-white/40 block uppercase text-[9px] tracking-widest font-bold">Service</span>
                        <span className="text-white font-medium uppercase text-[11px]">{bookedDetails.serviceName}</span>
                      </div>
                      <div>
                        <span className="text-white/40 block uppercase text-[9px] tracking-widest font-bold">Master Barber</span>
                        <span className="text-white font-medium uppercase text-[11px]">{bookedDetails.barberName.split(" ")[0]}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-3">
                      <div>
                        <span className="text-white/40 block uppercase text-[9px] tracking-widest font-bold">Date</span>
                        <span className="text-[#D7E2EA] font-semibold">{bookedDetails.date}</span>
                      </div>
                      <div>
                        <span className="text-white/40 block uppercase text-[9px] tracking-widest font-bold">Time Slot</span>
                        <span className="text-white font-bold text-[13px] text-[#BE4C00]">{bookedDetails.time}</span>
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-3 text-center text-[10px] text-white/50 tracking-wider">
                      📍 Rue Taha Hussein, Casablanca 20050 · 📞 {bookedDetails.phone}
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={closeAndClear}
                    className="bg-white hover:bg-[#D7E2EA] text-[#0C0C0C] px-10 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Got It, Thank You
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
