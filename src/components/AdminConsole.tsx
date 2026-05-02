import { useMemo } from 'react';
import { RefreshCcw, Plus, Trash2, X } from 'lucide-react';
import { useCustomization, Asset } from '../lib/customizationStore';

export function AdminConsole({ onClose }: { onClose: () => void }) {
  const { config, setConfig, resetConfig } = useCustomization();

  const updateField = <K extends keyof typeof config>(key: K, value: typeof config[K]) => {
    setConfig({ ...config, [key]: value });
  };

  const updateAsset = (index: number, patch: Partial<Asset>) => {
    setConfig({
      ...config,
      assets: config.assets.map((asset, i) => (i === index ? { ...asset, ...patch } : asset))
    });
  };

  const updateAssetFullSpecs = (index: number, value: string) => {
    updateAsset(index, {
      fullSpecs: value
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    });
  };

  const updateAssetHistory = (index: number, value: string) => {
    updateAsset(index, {
      history: value
        .split('\n')
        .map((line) => line.split('|').map((chunk) => chunk.trim()))
        .filter((parts): parts is [string, string] => parts.length >= 2 && parts[0] !== '' && parts[1] !== '')
        .map(([year, val]) => ({ year, val }))
    });
  };

  const addAsset = () => {
    setConfig({
      ...config,
      assets: [
        ...config.assets,
        {
          id: `OBJ-0${config.assets.length + 1}`,
          name: 'NEW ASSET',
          specs: 'NEW SPECS',
          price: '€ 0.00',
          img: '',
          fullSpecs: [],
          history: []
        }
      ]
    });
  };

  const assetsSummary = useMemo(
    () => config.assets.map((asset) => `${asset.id} • ${asset.name}`).join('\n'),
    [config.assets]
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl text-white overflow-y-auto custom-scrollbar p-6 md:p-12">
      <div className="max-w-[1400px] mx-auto relative">
        <button
          onClick={onClose}
          aria-label="Close admin console"
          className="absolute right-6 top-6 p-3 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-10">
          <div>
            <div className="text-[9px] uppercase tracking-[6px] text-[#c6b89e]/70 mb-4">ADMIN CUSTOMIZATION BACKDOOR</div>
            <h2 className="text-4xl md:text-5xl font-serif text-white">Hidden Admin Panel</h2>
            <p className="mt-4 text-sm text-white/60 max-w-2xl">
              Secret customization access for visitor-facing visuals, audio, hero copy, and asset metadata. Press <span className="font-mono text-[#c6b89e]">Alt+Shift+C</span> to toggle this console.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={resetConfig}
              className="inline-flex items-center gap-2 rounded-full border border-[#c6b89e]/40 px-4 py-3 text-sm text-[#c6b89e] hover:bg-[#c6b89e]/10 transition-colors"
            >
              <RefreshCcw className="w-4 h-4" /> Reset Defaults
            </button>
            <button
              onClick={addAsset}
              className="inline-flex items-center gap-2 rounded-full bg-[#c6b89e] px-4 py-3 text-sm font-semibold text-black hover:bg-[#e0c174] transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Asset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-10">
          <div className="space-y-8">
            <section className="rounded-3xl border border-white/10 bg-[#111111]/90 p-8 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
              <h3 className="text-xl font-semibold text-white mb-5">Visual & Audio</h3>

              <label className="block mb-4">
                <span className="text-sm uppercase tracking-[4px] text-[#c6b89e]/80">Background video URL</span>
                <input
                  type="text"
                  value={config.backgroundVideo}
                  onChange={(e) => updateField('backgroundVideo', e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080808] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                />
              </label>

              <label className="block mb-4">
                <span className="text-sm uppercase tracking-[4px] text-[#c6b89e]/80">Mask video URL</span>
                <input
                  type="text"
                  value={config.maskVideo}
                  onChange={(e) => updateField('maskVideo', e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080808] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                />
              </label>

              <label className="block mb-4">
                <span className="text-sm uppercase tracking-[4px] text-[#c6b89e]/80">Overlay opacity</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={config.overlayOpacity}
                  onChange={(e) => updateField('overlayOpacity', Number(e.target.value))}
                  className="mt-4 w-full"
                />
                <div className="mt-2 text-xs text-white/50">{config.overlayOpacity.toFixed(2)}</div>
              </label>

              <label className="block mb-4">
                <span className="text-sm uppercase tracking-[4px] text-[#c6b89e]/80">Audio source URL</span>
                <input
                  type="text"
                  value={config.audioUrl}
                  onChange={(e) => updateField('audioUrl', e.target.value)}
                  placeholder="Leave blank to use default audio"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080808] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                />
              </label>
            </section>

            <section className="rounded-3xl border border-white/10 bg-[#111111]/90 p-8 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
              <h3 className="text-xl font-semibold text-white mb-5">Hero Content</h3>

              <label className="block mb-4">
                <span className="text-sm uppercase tracking-[4px] text-[#c6b89e]/80">Title</span>
                <input
                  type="text"
                  value={config.heroTitle}
                  onChange={(e) => updateField('heroTitle', e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080808] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                />
              </label>

              <label className="block mb-4">
                <span className="text-sm uppercase tracking-[4px] text-[#c6b89e]/80">Subtitle</span>
                <input
                  type="text"
                  value={config.heroSubtitle}
                  onChange={(e) => updateField('heroSubtitle', e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080808] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                />
              </label>

              <label className="block mb-4">
                <span className="text-sm uppercase tracking-[4px] text-[#c6b89e]/80">Description</span>
                <textarea
                  value={config.heroDescription}
                  onChange={(e) => updateField('heroDescription', e.target.value)}
                  rows={4}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080808] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                />
              </label>

              <label className="block mb-4">
                <span className="text-sm uppercase tracking-[4px] text-[#c6b89e]/80">Button text</span>
                <input
                  type="text"
                  value={config.heroActionLabel}
                  onChange={(e) => updateField('heroActionLabel', e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080808] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                />
              </label>
            </section>

            <section className="rounded-3xl border border-white/10 bg-[#111111]/90 p-8 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
              <h3 className="text-xl font-semibold text-white mb-5">Assets List</h3>
              <div className="text-xs uppercase tracking-[4px] text-white/40 mb-4">{assetsSummary}</div>

              {config.assets.map((asset, index) => (
                <div key={asset.id} className="mb-6 rounded-2xl border border-white/10 bg-[#080808]/90 p-4">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="text-sm font-semibold text-white">{asset.id}</div>
                    <button
                      onClick={() => updateAsset(index, { id: `${asset.id}-x` })}
                      className="text-xs uppercase tracking-[3px] text-[#c6b89e]/80 hover:text-[#c6b89e]"
                    >
                      rename
                    </button>
                  </div>
                  <label className="block mb-3">
                    <span className="text-[10px] uppercase tracking-[4px] text-[#c6b89e]/70">Name</span>
                    <input
                      type="text"
                      value={asset.name}
                      onChange={(e) => updateAsset(index, { name: e.target.value })}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-[#020202] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                    />
                  </label>
                  <label className="block mb-3">
                    <span className="text-[10px] uppercase tracking-[4px] text-[#c6b89e]/70">Specs</span>
                    <input
                      type="text"
                      value={asset.specs}
                      onChange={(e) => updateAsset(index, { specs: e.target.value })}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-[#020202] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                    />
                  </label>
                  <label className="block mb-3">
                    <span className="text-[10px] uppercase tracking-[4px] text-[#c6b89e]/70">Price</span>
                    <input
                      type="text"
                      value={asset.price}
                      onChange={(e) => updateAsset(index, { price: e.target.value })}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-[#020202] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                    />
                  </label>
                  <label className="block mb-3">
                    <span className="text-[10px] uppercase tracking-[4px] text-[#c6b89e]/70">Image handle</span>
                    <input
                      type="text"
                      value={asset.img}
                      onChange={(e) => updateAsset(index, { img: e.target.value })}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-[#020202] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                    />
                  </label>
                  <label className="block mb-3">
                    <span className="text-[10px] uppercase tracking-[4px] text-[#c6b89e]/70">Full specs (one per line)</span>
                    <textarea
                      value={asset.fullSpecs.join('\n')}
                      onChange={(e) => updateAssetFullSpecs(index, e.target.value)}
                      rows={3}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-[#020202] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                    />
                  </label>
                  <label className="block mb-3">
                    <span className="text-[10px] uppercase tracking-[4px] text-[#c6b89e]/70">History (year | value per line)</span>
                    <textarea
                      value={asset.history.map((item) => `${item.year} | ${item.val}`).join('\n')}
                      onChange={(e) => updateAssetHistory(index, e.target.value)}
                      rows={3}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-[#020202] p-3 text-sm text-white outline-none focus:border-[#c6b89e] focus:ring-2 focus:ring-[#c6b89e]/20"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setConfig({ ...config, assets: config.assets.filter((_, i) => i !== index) })}
                    className="inline-flex items-center gap-2 rounded-full border border-[#ff4a00]/30 px-4 py-2 text-xs uppercase tracking-[4px] text-[#ff4a00] hover:bg-[#ff4a00]/10 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove asset
                  </button>
                </div>
              ))}
            </section>
          </div>

          <aside className="space-y-8">
            <section className="rounded-3xl border border-white/10 bg-[#111111]/90 p-8 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
              <h3 className="text-xl font-semibold text-white mb-5">Live Preview</h3>
              <div className="rounded-3xl border border-white/10 bg-[#080808] p-6 text-sm leading-7 text-white/70">
                <div className="uppercase tracking-[4px] text-[#c6b89e]/80 mb-3">Hero Title</div>
                <div className="text-lg font-semibold text-white mb-3">{config.heroTitle}</div>
                <div className="text-sm text-white/50 mb-5">{config.heroSubtitle}</div>
                <div className="text-xs uppercase tracking-[4px] text-[#c6b89e]/80 mb-2">Action</div>
                <div className="text-sm text-white/70">{config.heroActionLabel}</div>
              </div>
            </section>
            <section className="rounded-3xl border border-white/10 bg-[#111111]/90 p-8 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
              <h3 className="text-xl font-semibold text-white mb-5">Admin Notes</h3>
              <p className="text-sm text-white/60 leading-7">
                Changes are saved locally in this browser only. They will not be visible to visitors until the admin console is opened and persisted here.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
