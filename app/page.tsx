"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";

const WHATSAPP = "60166256738";

const services = [
  { icon: "✈️", title: "Flight Tickets", text: "Domestic and international flights with personal booking assistance.", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=85" },
  { icon: "🛂", title: "Visa Assistance", text: "Travel document guidance and application support for selected destinations.", image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1000&q=85" },
  { icon: "🏨", title: "Hotel Booking", text: "Hotel options for holidays, business trips and family stays.", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85" },
  { icon: "🚐", title: "Private Tours", text: "Private, family and group tours around Malaysia.", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85" },
];

const tours = [
  { type: "CITY ESCAPE", name: "Kuala Lumpur", detail: "Petronas Twin Towers, Batu Caves, KL Tower and city highlights.", duration: "Half day / Full day", image: "https://images.unsplash.com/photo-1508062878650-88b52897f298?auto=format&fit=crop&w=1100&q=85" },
  { type: "HIGHLAND RETREAT", name: "Cameron Highlands", detail: "Tea plantations, strawberry farms and refreshing mountain scenery.", duration: "Full day", image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1100&q=85" },
  { type: "ISLAND HOLIDAY", name: "Langkawi", detail: "Island hopping, cable car, Sky Bridge and beautiful beaches.", duration: "Full day / Multi-day", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1100&q=85" },
  { type: "MOUNTAIN ADVENTURE", name: "Genting Highlands", detail: "Scenic cable car rides, mountain views and family attractions.", duration: "Full day", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Genting_Highlands_1.jpg?width=1100" },
  { type: "HERITAGE JOURNEY", name: "Malacca", detail: "Dutch Square, A Famosa, Jonker Street and historic landmarks.", duration: "Full day", image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Dutch_Square_Malacca.JPG" },
  { type: "ISLAND GETAWAY", name: "Pangkor Island", detail: "Relaxed island atmosphere, coastal views and peaceful beaches.", duration: "Full day / Multi-day", image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1100&q=85" },
  { type: "SCENIC HIGHLANDS", name: "Penang Hill", detail: "Funicular railway, panoramic views and cool hilltop air.", duration: "Full day", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Penang_Hill_in_2023_02.jpg?width=1100" },
  { type: "TROPICAL ESCAPE", name: "Perhentian Islands", detail: "Turquoise water, beautiful beaches and private group tour options.", duration: "Full day / 2 days 1 night", image: "/terengganu-tour-live.svg" },
];

const transport = [
  { icon: "✈️", title: "KLIA Airport Transfer", text: "Airport pickup and drop-off for individuals, families and groups.", image: "/transport/airport-pickup.jpg" },
  { icon: "🚘", title: "Private Transport", text: "Comfortable point-to-point transport for your journey in Malaysia.", image: "/transport/airport-dropoff.jpg" },
  { icon: "🚗", title: "Car Rental", text: "Daily, weekly and monthly rental options. Ask about vehicle availability.", image: "/transport/car-rental.jpg" },
  { icon: "🧳", title: "Travel Assistance", text: "Practical travel support and transport arrangements for your trip.", image: "/transport/travel-assistance.jpg" },
];

const visaOptions = ["Thailand Visa", "Singapore Visa", "China Visa", "Other Destination Visas"];
const popularRoutes = ["Kuala Lumpur → Dhaka", "Kuala Lumpur → Bangkok", "Kuala Lumpur → Singapore", "Kuala Lumpur → Jakarta", "Kuala Lumpur → Jeddah", "Kuala Lumpur → Kathmandu"];

function whatsapp(message: string) {
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

function airportCode(value: string) {
  const match = value.toUpperCase().match(/(?:^|[^A-Z])([A-Z]{3})\)?\s*$/);
  return match?.[1] ?? value.trim().toUpperCase();
}

export default function Home() {
  const [from, setFrom] = useState("Kuala Lumpur (KUL)");
  const [to, setTo] = useState("Dhaka (DAC)");
  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [tripType, setTripType] = useState("Return");

  function submitFlight(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams({
      origin: airportCode(from),
      destination: airportCode(to),
      departure,
      passengers,
      tripType,
    });
    if (tripType === "Return" && returnDate) params.set("return", returnDate);
    window.location.href = `/flights?${params.toString()}`;
  }

  return (
    <main className="min-h-screen bg-[#f7f8fb] text-slate-900">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07172f]/95 text-white shadow-xl backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
          <a href="#home" className="flex items-center gap-3">
            <Image src="/mw-logo.jpeg" alt="Miah World logo" width={48} height={48} className="h-12 w-12 rounded-full bg-white object-contain p-1" />
            <span className="leading-tight"><strong className="block text-sm tracking-[0.12em] md:text-base">MIAH WORLD</strong><small className="text-[10px] tracking-[0.18em] text-amber-300 md:text-xs">TRAVELS & TOURS</small></span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 lg:flex">
            {[["Flights", "#flight-enquiry"], ["Flight routes", "#flights"], ["Other services", "#services"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => <a key={label} href={href} className="transition hover:text-amber-300">{label}</a>)}
          </nav>
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="rounded-full bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-[#07172f] shadow-lg transition hover:bg-amber-300 md:px-5 md:text-sm">WhatsApp Us</a>
        </div>
        <nav className="flex gap-5 overflow-x-auto border-t border-white/10 px-5 py-2 text-xs text-slate-300 lg:hidden">
          {[["Flights", "#flight-enquiry"], ["Flight routes", "#flights"], ["Other services", "#services"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => <a key={label} href={href} className="whitespace-nowrap">{label}</a>)}
        </nav>
      </header>

      <section id="home" className="relative isolate overflow-hidden bg-[#07172f]">
        <div className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: "url(/flight-hero.png)" }} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06152d]/90 via-[#07172f]/65 to-[#07172f]/20" />
        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1.1fr_.9fr]">
          <div className="max-w-2xl text-white">
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-white/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-amber-200">✦ FLIGHT TICKETS • MIAH WORLD</p>
            <h1 className="mt-7 text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">Find your next<br /><span className="text-amber-300">flight with us.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-200 md:text-lg">Tell us your route and travel dates. Our team will check current fares and help you confirm your flight by WhatsApp.</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href="#flight-enquiry" className="rounded-full bg-amber-400 px-7 py-4 font-extrabold text-[#07172f] shadow-xl transition hover:-translate-y-0.5 hover:bg-amber-300">Check Flight Fare ↗</a></div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-white/85"><span>✓ One-way or return</span><span>✓ Local & international routes</span><span>✓ Personal booking support</span></div>
          </div>
          <div id="flight-enquiry" className="scroll-mt-24 rounded-[2rem] border border-white/25 bg-white/95 p-6 shadow-2xl md:p-8">
            <p className="text-xs font-extrabold tracking-[0.22em] text-amber-600">FLIGHT TICKET ENQUIRY</p>
            <h2 className="mt-2 text-3xl font-black text-[#07172f]">Check a flight fare</h2>
    <p className="mt-2 text-sm text-slate-500">Share your route and dates. We’ll check the latest fare and availability for you.</p>
            <form onSubmit={submitFlight} className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1"><button type="button" onClick={() => setTripType("Return")} className={`rounded-lg py-2 text-sm font-bold ${tripType === "Return" ? "bg-[#07172f] text-white shadow" : "text-slate-600"}`}>Return</button><button type="button" onClick={() => setTripType("One way")} className={`rounded-lg py-2 text-sm font-bold ${tripType === "One way" ? "bg-[#07172f] text-white shadow" : "text-slate-600"}`}>One way</button></div>
              <div className="grid gap-3 sm:grid-cols-2"><label className="text-xs font-bold text-slate-600">FROM (AIRPORT CODE)<input required value={from} onChange={e => setFrom(e.target.value)} placeholder="KUL" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-amber-400" /></label><label className="text-xs font-bold text-slate-600">TO (AIRPORT CODE)<input required value={to} onChange={e => setTo(e.target.value)} placeholder="DAC" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-amber-400" /></label></div>
              <div className="grid gap-3 sm:grid-cols-2"><label className="text-xs font-bold text-slate-600">DEPARTURE DATE<input required type="date" value={departure} onChange={e => setDeparture(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-amber-400" /></label>{tripType === "Return" && <label className="text-xs font-bold text-slate-600">RETURN DATE<input type="date" min={departure || undefined} value={returnDate} onChange={e => setReturnDate(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-amber-400" /></label>}<label className="text-xs font-bold text-slate-600">PASSENGERS<select value={passengers} onChange={e => setPassengers(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-amber-400">{["1", "2", "3", "4", "5", "6", "7", "8", "9+"] .map(n => <option key={n} value={n}>{n} {n === "1" ? "Passenger" : "Passengers"}</option>)}</select></label></div>
              <button type="submit" className="w-full rounded-xl bg-amber-400 px-5 py-4 font-extrabold text-[#07172f] shadow-lg transition hover:bg-amber-300">Check fare with us ↗</button>
              <p className="text-center text-[11px] text-slate-500">Enter 3-letter airport codes, for example KUL and DAC.</p>
            </form>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 py-7 text-center md:grid-cols-4 md:px-8"><div><p className="text-2xl font-black text-[#07172f]">Flight tickets</p><p className="mt-1 text-xs text-slate-500">Our main service</p></div><div><p className="text-2xl font-black text-[#07172f]">Worldwide</p><p className="mt-1 text-xs text-slate-500">Ask about your route</p></div><div><p className="text-2xl font-black text-[#07172f]">Fare check</p><p className="mt-1 text-xs text-slate-500">Current price by enquiry</p></div><div><p className="text-2xl font-black text-[#07172f]">WhatsApp</p><p className="mt-1 text-xs text-slate-500">Talk with our team</p></div></div></section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-20 md:px-8"><div className="max-w-2xl"><p className="text-xs font-extrabold tracking-[0.22em] text-amber-600">ALSO AVAILABLE</p><h2 className="mt-3 text-4xl font-black tracking-tight text-[#07172f] md:text-5xl">Other travel services</h2><p className="mt-4 leading-7 text-slate-600">Flight tickets are our main service. You can also ask us about these optional travel arrangements.</p></div><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{services.filter(item => item.title !== "Flight Tickets").map(item => <article key={item.title} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><div className="relative h-44 overflow-hidden"><Image unoptimized fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" src={item.image} alt={item.title} className="object-cover transition duration-500 group-hover:scale-[1.03]"/></div><div className="p-6"><span className="text-3xl">{item.icon}</span><h3 className="mt-3 text-xl font-extrabold text-[#07172f]">{item.title}</h3><p className="mt-2 min-h-[72px] text-sm leading-6 text-slate-600">{item.text}</p><button type="button" onClick={() => whatsapp(`Assalamu Alaikum, I would like to enquire about ${item.title}. Please share details.`)} className="mt-4 text-sm font-extrabold text-amber-700">Enquire now ↗</button></div></article>)}</div></section>

      <section id="tours" className="bg-[#07172f] px-5 py-20 text-white md:px-8"><div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs font-extrabold tracking-[0.22em] text-amber-300">DISCOVER MALAYSIA</p><h2 className="mt-3 text-4xl font-black md:text-5xl">Places worth travelling for.</h2><p className="mt-4 max-w-2xl leading-7 text-slate-300">Private, family and group tour arrangements across Malaysia.</p></div><a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Assalamu Alaikum, please share your Malaysia tour packages.")}`} target="_blank" rel="noreferrer" className="w-fit rounded-full border border-amber-300/60 px-6 py-3 text-sm font-bold text-amber-200 hover:bg-white/10">Ask for tour packages ↗</a></div><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{tours.map(tour => <article key={tour.name} className="overflow-hidden rounded-3xl bg-white text-slate-900 shadow-xl"><div className="relative h-48 overflow-hidden"><Image unoptimized fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" src={tour.image} alt={tour.name} className="object-cover"/><span className="absolute left-4 top-4 rounded-full bg-[#07172f]/90 px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-amber-200">{tour.type}</span></div><div className="p-5"><h3 className="text-xl font-black text-[#07172f]">{tour.name}</h3><p className="mt-2 min-h-[72px] text-sm leading-6 text-slate-600">{tour.detail}</p><div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-xs font-semibold text-slate-500">{tour.duration}</span><button type="button" onClick={() => whatsapp(`Assalamu Alaikum, I would like to enquire about a ${tour.name} tour. Please share itinerary and pricing.`)} className="text-sm font-extrabold text-amber-700">Details ↗</button></div></div></article>)}</div></div></section>

      <section id="transport" className="mx-auto max-w-7xl px-5 py-20 md:px-8"><div className="text-center"><p className="text-xs font-extrabold tracking-[0.22em] text-amber-600">GETTING AROUND MALAYSIA</p><h2 className="mt-3 text-4xl font-black text-[#07172f] md:text-5xl">Transport that fits your trip.</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">Airport transfers, private transport and car rental enquiries for your travel plans.</p></div><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{transport.map(item => <article key={item.title} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"><div className="relative h-44"><Image fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" src={item.image} alt={item.title} className="object-cover"/></div><div className="p-6"><span className="text-2xl">{item.icon}</span><h3 className="mt-3 text-lg font-extrabold text-[#07172f]">{item.title}</h3><p className="mt-2 min-h-[72px] text-sm leading-6 text-slate-600">{item.text}</p><button type="button" onClick={() => whatsapp(`Assalamu Alaikum, I need information and pricing for ${item.title}.`)} className="mt-4 rounded-full bg-[#07172f] px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800">Get a quotation</button></div></article>)}</div></section>

      <section id="flights" className="bg-[#eef2f7] px-5 py-20 md:px-8"><div className="mx-auto max-w-7xl"><div className="text-center"><p className="text-xs font-extrabold tracking-[0.22em] text-amber-700">POPULAR FLIGHT ROUTES</p><h2 className="mt-3 text-4xl font-black text-[#07172f]">Where are you flying?</h2><p className="mt-4 text-slate-600">Ask our team for current fares, schedules and baggage allowances.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{popularRoutes.map(route => <button key={route} onClick={() => whatsapp(`Assalamu Alaikum, please check the latest flight fares for ${route}.`)} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-lg"><span><span className="block text-[10px] font-extrabold tracking-widest text-amber-700">POPULAR ROUTE</span><strong className="mt-2 block text-base text-[#07172f]">{route}</strong></span><span className="text-xl text-amber-600">↗</span></button>)}</div></div></section>

      <section id="visa" className="mx-auto max-w-7xl px-5 py-20 md:px-8"><div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center"><div><p className="text-xs font-extrabold tracking-[0.22em] text-amber-600">TRAVEL DOCUMENT SUPPORT</p><h2 className="mt-3 text-4xl font-black text-[#07172f] md:text-5xl">Visa assistance with clear guidance.</h2><p className="mt-5 leading-8 text-slate-600">Tell us where you plan to travel. Our team can explain document requirements and available assistance for your destination. Visa approval remains subject to the relevant authority.</p><button onClick={() => whatsapp("Assalamu Alaikum, I need visa assistance. Please let me know the required documents and process.")} className="mt-7 rounded-full bg-amber-400 px-7 py-3.5 font-extrabold text-[#07172f] shadow-lg hover:bg-amber-300">Ask about visa assistance ↗</button></div><div className="grid gap-3 sm:grid-cols-2">{visaOptions.map((v, i) => <button key={v} onClick={() => whatsapp(`Assalamu Alaikum, I would like to enquire about ${v}. Please share the requirements.`)} className="flex min-h-28 items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-amber-400 hover:shadow-md"><span><span className="block text-xs font-bold text-amber-700">{["🇹🇭", "🇸🇬", "🇨🇳", "🌏"][i]} VISA ENQUIRY</span><strong className="mt-2 block text-lg text-[#07172f]">{v}</strong></span><span className="text-xl text-amber-600">↗</span></button>)}</div></div></section>

      <section id="about" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-2"><div><p className="text-xs font-extrabold tracking-[0.22em] text-amber-600">ABOUT MIAH WORLD</p><h2 className="mt-3 text-4xl font-black leading-tight text-[#07172f] md:text-5xl">Your trusted travel partner in Malaysia.</h2><p className="mt-6 text-lg leading-8 text-slate-600">MIAH WORLD TRAVELS &amp; TOURS helps travellers arrange flights, visa assistance, hotels, tours and transport with friendly, practical support from our Malaysia-based team.</p><p className="mt-4 leading-7 text-slate-600">Whether you are travelling for family, business, holidays or group trips, our goal is simple: make your journey easier from planning to arrival.</p><div className="mt-8 flex flex-wrap gap-3">{["Personal assistance", "Complete travel support", "Malaysia local knowledge"].map(item => <span key={item} className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-900">✓ {item}</span>)}</div></div><div className="relative overflow-hidden rounded-[2rem] bg-[#07172f] p-3 shadow-2xl"><div className="relative h-[360px] w-full md:h-[420px]"><Image unoptimized fill sizes="(max-width: 1023px) 100vw, 50vw" src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=85" alt="Travellers exploring a destination" className="rounded-[1.5rem] object-cover"/></div><div className="absolute bottom-8 left-8 rounded-2xl bg-white p-5 shadow-xl"><p className="text-[10px] font-black tracking-[0.2em] text-blue-700">FLYWITHMIA</p><p className="mt-1 text-xl font-black text-[#07172f]">Plan. Travel. Enjoy.</p></div></div></section>

      <section className="bg-amber-400 px-5 py-16 md:px-8"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><p className="text-xs font-black tracking-[0.2em] text-[#07172f]/70 md:text-sm">YOUR NEXT JOURNEY STARTS HERE</p><h2 className="mt-2 text-3xl font-black text-[#07172f] md:text-4xl">Tell us where you want to go.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-[#07172f]/75">Share your dates, destination and requirements. Our team will help you explore the next step.</p></div><button type="button" onClick={() => whatsapp("Assalamu Alaikum, I would like help planning my next trip. Please contact me.")} className="shrink-0 rounded-full bg-[#07172f] px-8 py-4 font-extrabold text-white shadow-xl hover:bg-slate-800">Plan My Trip ↗</button></div></section>

      <footer id="contact" className="bg-[#061329] px-5 py-16 text-white md:px-8"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]"><div><div className="flex items-center gap-3"><Image src="/mw-logo.jpeg" alt="Miah World logo" width={56} height={56} className="h-14 w-14 rounded-full bg-white p-1 object-contain"/><div><strong className="block tracking-wider">MIAH WORLD</strong><span className="text-xs tracking-[0.18em] text-amber-300">TRAVELS & TOURS</span></div></div><p className="mt-5 max-w-md text-sm leading-7 text-slate-300">Your Malaysia-based travel partner for flight tickets, visa assistance, hotels, tours and transport services.</p><p className="mt-5 text-sm font-bold text-amber-300">FLY WITH MIAH. TRAVEL WITH CONFIDENCE.</p></div><div><h3 className="text-lg font-extrabold">Contact our team</h3><div className="mt-5 space-y-3 text-sm text-slate-300"><p>Phone / WhatsApp: <a className="font-bold text-white" href="tel:+60166256738">+60 16-625 6738</a></p><p>Email: <a className="font-bold text-white" href="mailto:miahworld53@gmail.com">miahworld53@gmail.com</a></p><a className="inline-block rounded-full bg-amber-400 px-5 py-3 font-extrabold text-[#07172f]" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">Message on WhatsApp ↗</a></div></div><div><h3 className="text-lg font-extrabold">Visit us</h3><p className="mt-5 text-sm leading-7 text-slate-300">A-LG, 05, Sungai Besi Serdang Perdana,<br />Taman Serdang Perdana,<br />43300 Seri Kembangan, Selangor, Malaysia</p><a className="mt-4 inline-block text-sm font-bold text-amber-300" href="https://www.google.com/maps/search/?api=1&query=Miah+World+Travels+Tours+Seri+Kembangan" target="_blank" rel="noreferrer">Find us on Google Maps ↗</a></div></div><div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-slate-400">© {new Date().getFullYear()} MIAH WORLD TRAVELS & TOURS (M) SDN BHD. All rights reserved.</div></footer>

      <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" aria-label="Chat with Miah World on WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-2xl text-white shadow-2xl ring-4 ring-white transition hover:scale-105">☏</a>
    </main>
  );
}
