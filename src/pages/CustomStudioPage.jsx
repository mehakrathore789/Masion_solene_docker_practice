import React, { useMemo, useState } from 'react';
import { Sparkles, BookmarkPlus, ShoppingBag, Flame, Check } from 'lucide-react';
import {
  STUDIO_MOODS,
  STUDIO_NOTES,
  STUDIO_SIZES,
  STUDIO_VESSELS,
  STUDIO_WICKS,
} from '../data/studioOptions';
import CandleArtwork from '../components/common/CandleArtwork';
import { useStore } from '../context/StoreContext';

export default function CustomStudioPage() {
  const { addToCart, saveCustomCandle } = useStore();

  const [selectedMood, setSelectedMood] = useState(STUDIO_MOODS[0].id);
  const [topNote, setTopNote] = useState('cypress');
  const [heartNote, setHeartNote] = useState('hinoki');
  const [baseNote, setBaseNote] = useState('vetiver');
  const [vesselId, setVesselId] = useState('alabaster');
  const [wickId, setWickId] = useState('cotton');
  const [sizeId, setSizeId] = useState('12oz');
  const [blendName, setBlendName] = useState('Evening Sanctuary');
  const [monogram, setMonogram] = useState('M · S');
  const [lit, setLit] = useState(true);

  const applyMoodPreset = (mood) => {
    setSelectedMood(mood.id);
    setTopNote(mood.recommendedTop);
    setHeartNote(mood.recommendedHeart);
    setBaseNote(mood.recommendedBase);
  };

  const vessel = STUDIO_VESSELS.find((v) => v.id === vesselId) || STUDIO_VESSELS[0];
  const wick = STUDIO_WICKS.find((w) => w.id === wickId) || STUDIO_WICKS[0];
  const size = STUDIO_SIZES.find((s) => s.id === sizeId) || STUDIO_SIZES[1];

  const topObj = STUDIO_NOTES.top.find((n) => n.id === topNote);
  const heartObj = STUDIO_NOTES.heart.find((n) => n.id === heartNote);
  const baseObj = STUDIO_NOTES.base.find((n) => n.id === baseNote);

  const totalPrice = useMemo(
    () => size.basePrice + vessel.priceDelta + wick.priceDelta,
    [size, vessel, wick]
  );

  const buildSpec = () => ({
    name: blendName.trim() || 'Bespoke Botanical Blend',
    vesselName: vessel.name,
    vesselColor: vessel.color,
    wickName: wick.name,
    wickId: wick.id,
    sizeLabel: size.label,
    burnTime: size.burnTime,
    monogram: monogram.trim().slice(0, 8),
    price: totalPrice,
    notesSummary: `${topObj?.name} · ${heartObj?.name} · ${baseObj?.name}`,
  });

  const handleAddCustomToCart = () => {
    const spec = buildSpec();
    addToCart(
      {
        id: 'custom-candle',
        slug: 'custom-studio',
        name: spec.name,
        shape: 'ceramic-jar',
        vesselColor: spec.vesselColor,
        waxColor: '#F3EAD8',
        accentColor: '#B86B35',
      },
      `${spec.sizeLabel} · ${spec.vesselName}`,
      spec.price,
      1,
      { ...spec, id: Date.now() }
    );
  };

  const handleSaveFormulation = () => {
    saveCustomCandle(buildSpec());
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E7DDD0] pb-8">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#B86B35]">
          <Sparkles className="h-3.5 w-3.5" />
          Bespoke Pouring Studio
        </span>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1F1A17] sm:text-5xl">
          Compose Your Custom Candle
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4A3F35]">
          Design a made-to-order botanical candle by choosing your atmospheric mood,
          layering Top, Heart, and Base notes, selecting a stoneware glaze, and
          monogramming your cotton apothecary label.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Live Studio Preview */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-[2rem] border border-[#E7DDD0] bg-gradient-to-b from-[#F2ECE1] to-[#E9DFCE] p-6 sm:p-8 shadow-warm">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A6D61]">
                Live Vessel Simulation
              </span>
              <button
                type="button"
                onClick={() => setLit((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C5B3] bg-[#FAF7F2] px-3 py-1 text-[11px] font-medium text-[#4A3F35] hover:border-[#B86B35]"
              >
                <Flame
                  className={`h-3.5 w-3.5 ${lit ? 'text-[#B86B35]' : 'text-[#9E8D7B]'}`}
                />
                <span>{lit ? 'Lit Preview' : 'Unlit'}</span>
              </button>
            </div>

            <div className="my-4">
              <CandleArtwork
                shape="ceramic-jar"
                vesselColor={vessel.color}
                waxColor="#F4ECD9"
                accentColor="#B86B35"
                wickType={wickId}
                lit={lit}
                monogram={monogram}
                labelTitle={blendName || 'BESPOKE BLEND'}
                labelSub={`${size.burnTime} · ${vessel.name.split(' ')[0]}`}
                size="lg"
              />
            </div>

            <div className="rounded-2xl border border-[#D4C5B3]/70 bg-[#FAF7F2]/90 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1F1A17]">
                    {blendName || 'Bespoke Botanical Blend'}
                  </h2>
                  <p className="text-xs text-[#7A6D61]">
                    {size.label} · {vessel.name}
                  </p>
                </div>
                <span className="font-serif text-2xl font-semibold text-[#B86B35]">
                  ${totalPrice}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#E7DDD0] pt-3 text-[11px]">
                <div>
                  <span className="block font-mono text-[9px] uppercase text-[#7A6D61]">
                    Top
                  </span>
                  <span className="font-medium text-[#1F1A17]">{topObj?.name}</span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase text-[#7A6D61]">
                    Heart
                  </span>
                  <span className="font-medium text-[#1F1A17]">{heartObj?.name}</span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase text-[#7A6D61]">
                    Base
                  </span>
                  <span className="font-medium text-[#1F1A17]">{baseObj?.name}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={handleAddCustomToCart}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1F1A17] py-3 text-xs font-medium text-[#FAF7F2] transition hover:bg-[#B86B35]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Pour & Add to Bag — ${totalPrice}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveFormulation}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D4C5B3] bg-white px-4 py-3 text-xs font-medium text-[#1F1A17] transition hover:border-[#1F1A17]"
                >
                  <BookmarkPlus className="h-4 w-4 text-[#B86B35]" />
                  <span>Save Formula</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Step-by-Step Builder */}
        <div className="space-y-8 lg:col-span-7">
          {/* Step 1: Mood Starting Point */}
          <section className="rounded-3xl border border-[#E7DDD0] bg-white/70 p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B86B35]">
              Step 01 · Atmospheric Mood Quiz
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1F1A17]">
              How should your space feel?
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {STUDIO_MOODS.map((mood) => {
                const active = selectedMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() => applyMoodPreset(mood)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-[#1F1A17] bg-[#1F1A17] text-[#FAF7F2]'
                        : 'border-[#E7DDD0] bg-[#FAF7F2] text-[#1F1A17] hover:border-[#B86B35]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg font-semibold">
                        {mood.name}
                      </span>
                      {active && <Check className="h-4 w-4 text-[#D48C46]" />}
                    </div>
                    <p
                      className={`mt-1 text-xs ${
                        active ? 'text-[#C7B9A8]' : 'text-[#7A6D61]'
                      }`}
                    >
                      {mood.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Custom Fragrance Pyramid */}
          <section className="rounded-3xl border border-[#E7DDD0] bg-white/70 p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B86B35]">
              Step 02 · Fine-Tune Botanical Pyramid
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1F1A17]">
              Layer Top, Heart & Base Notes
            </h3>

            {[
              { title: 'Top Note (First Impression)', key: 'top', value: topNote, setter: setTopNote },
              { title: 'Heart Note (Room Character)', key: 'heart', value: heartNote, setter: setHeartNote },
              { title: 'Base Note (Lingering Warmth)', key: 'base', value: baseNote, setter: setBaseNote },
            ].map((tier) => (
              <div key={tier.key} className="mt-5">
                <p className="mb-2 text-xs font-semibold text-[#4A3F35]">{tier.title}</p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {STUDIO_NOTES[tier.key].map((note) => {
                    const selected = tier.value === note.id;
                    return (
                      <button
                        key={note.id}
                        type="button"
                        onClick={() => tier.setter(note.id)}
                        className={`rounded-xl border p-3 text-left transition ${
                          selected
                            ? 'border-[#B86B35] bg-[#B86B35]/10 text-[#1F1A17]'
                            : 'border-[#E7DDD0] bg-[#FAF7F2] text-[#4A3F35] hover:border-[#C7B9A8]'
                        }`}
                      >
                        <span className="block text-xs font-semibold">{note.name}</span>
                        <span className="mt-0.5 block text-[10px] text-[#7A6D61]">
                          {note.profile}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>

          {/* Step 3: Vessel, Wick & Size */}
          <section className="rounded-3xl border border-[#E7DDD0] bg-white/70 p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B86B35]">
              Step 03 · Vessel Glaze, Wick & Volume
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1F1A17]">
              Choose Hardware & Craft Details
            </h3>

            {/* Vessels */}
            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold text-[#4A3F35]">
                Kiln-Fired Stoneware Finish
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {STUDIO_VESSELS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVesselId(v.id)}
                    className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition ${
                      vesselId === v.id
                        ? 'border-[#1F1A17] bg-[#F2ECE1]'
                        : 'border-[#E7DDD0] bg-[#FAF7F2] hover:border-[#C7B9A8]'
                    }`}
                  >
                    <span
                      className="h-6 w-6 shrink-0 rounded-full border border-black/15"
                      style={{ backgroundColor: v.color }}
                    />
                    <div>
                      <span className="block text-xs font-semibold text-[#1F1A17]">
                        {v.name}
                      </span>
                      <span className="font-mono text-[10px] text-[#7A6D61]">
                        {v.priceDelta === 0 ? 'Included' : `+$${v.priceDelta}`}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Wicks & Size */}
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-semibold text-[#4A3F35]">Wick Geometry</p>
                <div className="space-y-2">
                  {STUDIO_WICKS.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWickId(w.id)}
                      className={`w-full rounded-xl border p-3 text-left transition ${
                        wickId === w.id
                          ? 'border-[#1F1A17] bg-[#1F1A17] text-[#FAF7F2]'
                          : 'border-[#E7DDD0] bg-[#FAF7F2] text-[#1F1A17]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>{w.name}</span>
                        <span className="font-mono text-[10px]">
                          {w.priceDelta === 0 ? 'Standard' : `+$${w.priceDelta}`}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-[11px] ${
                          wickId === w.id ? 'text-[#C7B9A8]' : 'text-[#7A6D61]'
                        }`}
                      >
                        {w.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-[#4A3F35]">Pour Volume</p>
                <div className="space-y-2">
                  {STUDIO_SIZES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSizeId(s.id)}
                      className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                        sizeId === s.id
                          ? 'border-[#1F1A17] bg-[#1F1A17] text-[#FAF7F2]'
                          : 'border-[#E7DDD0] bg-[#FAF7F2] text-[#1F1A17]'
                      }`}
                    >
                      <div>
                        <span className="block text-xs font-semibold">{s.label}</span>
                        <span
                          className={`font-mono text-[10px] ${
                            sizeId === s.id ? 'text-[#C7B9A8]' : 'text-[#7A6D61]'
                          }`}
                        >
                          {s.burnTime} burn time
                        </span>
                      </div>
                      <span className="font-mono text-xs font-semibold">
                        ${s.basePrice}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Step 4: Label Personalization */}
          <section className="rounded-3xl border border-[#E7DDD0] bg-white/70 p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B86B35]">
              Step 04 · Cotton Label Typography
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1F1A17]">
              Name Your Formulation
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#4A3F35]">
                  Candle Title (printed on cotton label)
                </label>
                <input
                  type="text"
                  maxLength={24}
                  value={blendName}
                  onChange={(e) => setBlendName(e.target.value)}
                  placeholder="e.g. Sunday Rain, Villa No. 4"
                  className="mt-1.5 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4A3F35]">
                  Monogram / Initials
                </label>
                <input
                  type="text"
                  maxLength={8}
                  value={monogram}
                  onChange={(e) => setMonogram(e.target.value)}
                  placeholder="e.g. C · V"
                  className="mt-1.5 w-full rounded-xl border border-[#D4C5B3] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F1A17] focus:border-[#B86B35] focus:outline-none"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
