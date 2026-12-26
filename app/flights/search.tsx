"use client";

import { useEffect, useState } from "react";

const WHATSAPP = "60166256738";

export default function FlightSearch() {
  const [origin, setOrigin] = useState("KUL");
  const [destination, setDestination] = useState("DAC");
  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [tripType, setTripType] = useState("Return");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has("origin")) setOrigin(params.get("origin")!.toUpperCase());
    if (params.has("destination")) setDestination(params.get("destination")!.toUpperCase());
    if (params.has("departure")) setDeparture(params.get("departure")!);
    if (params.has("return")) setReturnDate(params.get("return")!);
    if (params.has("passengers")) setPassengers(params.get("passengers")!);
    if (params.has("tripType")) setTripType(params.get("tripType")!);
  }, []);

  function requestFare(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const route = `${origin.toUpperCase()} to ${destination.toUpperCase()}`;
    const dates = tripType === "Return" && returnDate ? `${departure} to ${returnDate}` : departure;
    const message = `Assalamu Alaikum, please check the latest flight fare and availability.\nRoute: ${route}\nTrip: ${tripType}\nDate(s): ${dates}\nPassengers: ${passengers}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-[#07172f] px-5 py-5 text-white"><div className="mx-auto flex max-w-5xl items-center justify-between"><a href="/" className="font-black tracking-wider">MIAH WORLD</a><a href="/" className="text-sm font-semibold text-amber-200">Back to home</a></div></header>
      <section className="mx-auto max-w-5xl px-5 py-12">
        <p className="text-xs font-extrabold tracking-[0.22em] text-blue-700">FLIGHT FARE ENQUIRY</p>
        <h1 className="mt-2 text-4xl font-black text-[#07172f]">Check a flight fare</h1>
        <p className="mt-3 text-slate-600">Send your trip details to our team. We’ll check the latest fare and availability in our booking system and reply to you.</p>
        <form onSubmit={requestFare} className="mt-8 grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg md:grid-cols-3 md:p-7">
          <label className="text-xs font-bold text-slate-600">FROM (AIRPORT CODE)<input required maxLength={3} value={origin} onChange={e => setOrigin(e.target.value.toUpperCase())} placeholder="KUL" className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-base font-bold text-slate-900" /></label>
          <label className="text-xs font-bold text-slate-600">TO (AIRPORT CODE)<input required maxLength={3} value={destination} onChange={e => setDestination(e.target.value.toUpperCase())} placeholder="DAC" className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-base font-bold text-slate-900" /></label>
          <label className="text-xs font-bold text-slate-600">TRIP TYPE<select value={tripType} onChange={e => setTripType(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base font-bold text-slate-900"><option>Return</option><option>One way</option></select></label>
          <label className="text-xs font-bold text-slate-600">DEPARTURE DATE<input required type="date" value={departure} onChange={e => setDeparture(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-base text-slate-900" /></label>
          {tripType === "Return" && <label className="text-xs font-bold text-slate-600">RETURN DATE<input required type="date" min={departure || undefined} value={returnDate} onChange={e => setReturnDate(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-base text-slate-900" /></label>}
          <label className="text-xs font-bold text-slate-600">PASSENGERS<select value={passengers} onChange={e => setPassengers(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base font-bold text-slate-900">{Array.from({ length: 9 }, (_, i) => String(i + 1)).map(n => <option key={n} value={n}>{n} {n === "1" ? "passenger" : "passengers"}</option>)}</select></label>
          <button className="self-end rounded-xl bg-green-600 px-5 py-3.5 font-extrabold text-white hover:bg-green-700 md:col-span-3">Ask us to check this fare on WhatsApp</button>
          <p className="md:col-span-3 text-xs text-slate-500">Fare and seat availability are confirmed by our team before booking. No online payment is taken here.</p>
        </form>
      </section>
    </main>
  );
}
