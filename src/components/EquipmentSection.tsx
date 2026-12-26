import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  EQUIPMENT_ITEMS,
  type EquipmentFilter,
  type EquipmentItem,
} from '../data/gymData';

const TABS: { id: EquipmentFilter; label: string }[] = [
  { id: 'all', label: 'All Zones' },
  { id: 'strength', label: 'Strength' },
  { id: 'cardio', label: 'Cardio' },
  { id: 'functional', label: 'Functional' },
];

export function EquipmentSection() {
  const [activeTab, setActiveTab] = useState<EquipmentFilter>('all');
  const [selectedItem, setSelectedItem] = useState<EquipmentItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedItem]);

  const visibleStrength =
    activeTab === 'all' || activeTab === 'strength'
      ? EQUIPMENT_ITEMS.filter((i) => i.zone === 'strength')
      : [];
  const visibleCardio =
    activeTab === 'all' || activeTab === 'cardio'
      ? EQUIPMENT_ITEMS.filter((i) => i.zone === 'cardio')
      : [];
  const visibleFunctional =
    activeTab === 'all' || activeTab === 'functional'
      ? EQUIPMENT_ITEMS.filter((i) => i.zone === 'functional')
      : [];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab(TABS[(index + 1) % TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab(TABS[(index - 1 + TABS.length) % TABS.length].id);
    }
  };

  const renderCard = (item: EquipmentItem) => (
    <button
      key={item.id}
      type="button"
      onClick={() => setSelectedItem(item)}
      className="group text-left flex flex-col gap-3 p-6 rounded-lg border border-[#343439] bg-[#1F1F24] hover:border-[#FF5A1F] transition-colors duration-150 h-full cursor-pointer"
    >
      <div className="flex items-start justify-between gap-3 w-full">
        <h3 className="text-base font-bold text-[#E3E2E7] group-hover:text-[#FF5A1F] transition-colors duration-150">
          {item.name}
        </h3>
        <span className="font-mono text-xs text-[#FF5A1F] tabular-nums whitespace-nowrap shrink-0">
          {item.countLabel}
        </span>
      </div>
      <p className="text-[13px] leading-relaxed text-[#C7C6CB]">
        {item.description}
      </p>
      <span className="mt-auto pt-1 text-xs font-medium text-[#919095] group-hover:text-[#E3E2E7] transition-colors duration-150">
        View specs
      </span>
    </button>
  );

  return (
    <section
      id="equipment"
      className="bg-[#1A1B20] border-y border-[#343439] py-12 lg:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display font-bold text-[clamp(1.65rem,3vw,2.25rem)] leading-tight tracking-tight text-[#E3E2E7]">
              Gym Equipment Lineup
            </h2>
            <p className="text-[15px] text-[#C7C6CB]">
              Switch zones to inspect every rack, machine, and conditioning station.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Equipment zones"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#292A2E] border border-[#343439] w-fit"
          >
            {TABS.map((tab, idx) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FF5A1F] text-[#121317]'
                      : 'text-[#C7C6CB] hover:text-[#E3E2E7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {visibleStrength.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {visibleStrength.map(renderCard)}
            </div>
          )}

          {visibleCardio.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {visibleCardio.map(renderCard)}
            </div>
          )}

          {visibleFunctional.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {visibleFunctional.map(renderCard)}
            </div>
          )}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedItem.name} specifications`}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-[#0D0E12]/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl border border-[#343439] bg-[#1F1F24] overflow-hidden"
          >
            <div className="px-6 py-4 bg-[#0D0E12] border-b border-[#343439] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-[#FF5A1F] tabular-nums shrink-0">
                  {selectedItem.countLabel}
                </span>
                <span className="text-xs text-[#919095] capitalize">
                  {selectedItem.zone} zone
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close specifications"
                className="w-9 h-9 rounded-full border border-[#343439] bg-[#1F1F24] text-[#E3E2E7] hover:border-[#FF5A1F] hover:text-[#FF5A1F] flex items-center justify-center transition-colors duration-150 shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-2xl font-bold text-[#E3E2E7]">
                  {selectedItem.name}
                </h3>
                <p className="font-mono text-xs text-[#FEB700]">
                  {selectedItem.brandNote}
                </p>
                <p className="text-sm leading-relaxed text-[#C7C6CB] pt-1">
                  {selectedItem.description}
                </p>
              </div>

              <div className="border-t border-[#343439] pt-4 flex flex-col gap-2">
                <h4 className="text-xs font-semibold text-[#E3E2E7]">
                  Floor Specifications
                </h4>
                <ul className="flex flex-col gap-1.5 text-sm text-[#C7C6CB]">
                  {selectedItem.details.map((detail) => (
                    <li key={detail} className="leading-snug">
                      · {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-[#1A1B20] border border-[#343439] px-4 py-3 text-xs leading-relaxed text-[#C7C6CB]">
                <span className="font-semibold text-[#FEB700]">Peak-hour tip: </span>
                {selectedItem.peakTip}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
