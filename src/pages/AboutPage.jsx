import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Flame, Recycle, Award, ChevronDown } from 'lucide-react';
import atelierPouringImg from '../assets/images/atelier-pouring.jpg';
import { CARE_FAQ } from '../data/journal';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Botanical Oil Distillation & Compounding',
    detail:
      'We partner directly with cold-press citrus orchards in Calabria, cedar distillers in Oregon, and ethical resin harvesters to blend IFRA-51st compliant scent oils at 10–12% concentration.',
  },
  {
    step: '02',
    title: 'Small-Batch Hand Pouring at 142°F',
    detail:
      'Our signature virgin coconut-soy and filtered wildflower beeswax is melted in brass-lined kettles and poured at precisely 142°F into pre-warmed kiln stoneware to prevent air pockets.',
  },
  {
    step: '03',
    title: '14-Day Cedar Rack Curing',
    detail:
      'Rather than shipping freshly cooled wax, every batch rests for two full weeks in humidity-controlled cedar shelving so fragrance esters bind evenly across the wax matrix.',
  },
  {
    step: '04',
    title: 'Circular Stoneware Refill Loop',
    detail:
      'Return three clean empty Maison Solène stoneware vessels via your Collector Dashboard for $36 in refill studio credit—keeping architectural ceramics in circulation.',
  },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#E7DDD0] bg-[#F2ECE1]/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
              Our Craft & Philosophy
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-[#1F1A17] sm:text-6xl">
              Slow-poured rituals rooted in botanical honesty.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4A3F35]">
              Founded in 2021 in Portland’s Pearl District, Maison Solène began with
              a simple frustration: luxury candles often hid petroleum paraffin and
              harsh synthetic fixatives behind minimalist labels. We set out to build
              an open-ledger candle studio—where every wax origin, wick gauge, and
              essential oil batch is transparent.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#1F1A17] px-6 py-3 text-xs font-medium text-[#FAF7F2] hover:bg-[#B86B35] transition"
              >
                <span>Shop Small-Batch Pours</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/custom-studio"
                className="inline-flex items-center gap-2 rounded-full border border-[#C7B9A8] px-6 py-3 text-xs font-medium text-[#1F1A17] hover:bg-[#FAF7F2] transition"
              >
                <span>Design a Bespoke Candle</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-[#E7DDD0] shadow-warm-lg">
              <img
                src={atelierPouringImg}
                alt="Artisan hand-pouring golden botanical wax from a brass pitcher into stoneware vessels"
                className="h-[420px] w-full object-cover sm:h-[480px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 rounded-3xl border border-[#E7DDD0] bg-[#FAF7F2] p-8 md:grid-cols-4">
          {[
            { icon: Leaf, value: '100%', label: 'Plant & Apiary Wax' },
            { icon: Flame, value: '42,000+', label: 'Hours of Clean Burn Poured' },
            { icon: Recycle, value: '6,400+', label: 'Stoneware Vessels Refilled' },
            { icon: Award, value: '14 Days', label: 'Minimum Studio Cure Time' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="mx-auto h-5 w-5 text-[#B86B35]" />
              <p className="mt-3 font-serif text-3xl font-semibold text-[#1F1A17] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[#7A6D61]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pouring Process */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
            Inside The Pour House
          </span>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#1F1A17]">
            From Botanical Harvest to Lit Flame
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-3xl border border-[#E7DDD0] bg-[#F2ECE1]/60 p-7"
            >
              <span className="font-mono text-xs font-semibold text-[#B86B35]">
                STEP {item.step}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1F1A17]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A3F35]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
            Sourcing & Refill Questions
          </span>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#1F1A17]">
            Studio Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E7DDD0] rounded-3xl border border-[#E7DDD0] bg-white/80 px-6 sm:px-8">
          {CARE_FAQ.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-serif text-xl font-semibold text-[#1F1A17]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#7A6D61] transition-transform ${
                      open ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {open && (
                  <p className="pb-5 text-sm leading-relaxed text-[#4A3F35]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
