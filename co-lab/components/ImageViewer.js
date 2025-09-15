import { useState } from 'react';

export default function ImageViewer({ baseUrl, heatmapUrl, maskUrl, hotspots=[] }) {
  const [opacity, setOpacity] = useState(0.5);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showMask, setShowMask] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({x:0,y:0});
  const [compare, setCompare] = useState(100); // percentage of base visible (A/B)

  const onWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.1 : -0.1;
    setZoom(z => Math.min(5, Math.max(0.5, z + delta)));
  };

  const reset = () => { setZoom(1); setOffset({x:0,y:0}); setCompare(100); };

  return (
    <div className="bg-card border border-border rounded-2xl shadow-soft p-4">
      <div className="flex items-center gap-3 mb-3 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={showHeatmap} onChange={(e)=>setShowHeatmap(e.target.checked)} />
          Heatmap
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={showMask} onChange={(e)=>setShowMask(e.target.checked)} />
          Segmentation mask
        </label>
        <div className="flex items-center gap-2">
          <span>Opacity</span>
          <input aria-label="Heatmap opacity" type="range" min="0" max="1" step="0.05" value={opacity} onChange={(e)=>setOpacity(parseFloat(e.target.value))} />
        </div>
        <div className="flex items-center gap-2">
          <span>Compare</span>
          <input aria-label="Compare slider" type="range" min="0" max="100" value={compare} onChange={(e)=>setCompare(parseInt(e.target.value))} />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button onClick={()=>setZoom(z=>Math.min(5,z+0.2))} className="px-3 py-1 rounded-xl border border-border">+</button>
          <button onClick={()=>setZoom(z=>Math.max(0.5,z-0.2))} className="px-3 py-1 rounded-xl border border-border">-</button>
          <button onClick={reset} className="px-3 py-1 rounded-xl border border-border">Reset</button>
        </div>
      </div>
      <div
        className="relative overflow-hidden rounded-xl border border-border"
        style={{height: 360, background: '#fff'}}
        onWheel={onWheel}
        onMouseDown={(e)=>{
          e.currentTarget.dataset.dragging = '1';
          e.currentTarget.dataset.startX = e.clientX;
          e.currentTarget.dataset.startY = e.clientY;
          e.currentTarget.dataset.origX = offset.x;
          e.currentTarget.dataset.origY = offset.y;
        }}
        onMouseUp={(e)=>{ e.currentTarget.dataset.dragging=''; }}
        onMouseLeave={(e)=>{ e.currentTarget.dataset.dragging=''; }}
        onMouseMove={(e)=>{
          const el = e.currentTarget;
          if (el.dataset.dragging==='1') {
            const dx = e.clientX - parseFloat(el.dataset.startX);
            const dy = e.clientY - parseFloat(el.dataset.startY);
            setOffset({ x: parseFloat(el.dataset.origX) + dx, y: parseFloat(el.dataset.origY) + dy });
          }
        }}
      >
        {/* Base image */}
        <img
          src={baseUrl}
          alt="Uploaded pathology"
          style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`, transformOrigin: '0 0', clipPath: `inset(0 ${100-compare}% 0 0)` }}
          className="absolute top-0 left-0 select-none pointer-events-none"
        />
        {/* Heatmap overlay */}
        {showHeatmap && (
          <img
            src={heatmapUrl}
            alt="Heatmap overlay"
            style={{ opacity, transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`, transformOrigin: '0 0' }}
            className="absolute top-0 left-0 mix-blend-multiply select-none pointer-events-none"
          />
        )}
        {/* Mask overlay */}
        {showMask && (
          <img
            src={maskUrl}
            alt="Segmentation mask overlay"
            style={{ opacity: 0.6, transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`, transformOrigin: '0 0' }}
            className="absolute top-0 left-0 select-none pointer-events-none"
          />
        )}
        {/* Mini-map simple corner */}
        <div className="absolute bottom-2 right-2 bg-white/80 border border-border rounded-md px-2 py-1 text-xs">
          Zoom: {zoom.toFixed(1)}
        </div>
      </div>

      {hotspots?.length > 0 && (
        <div className="mt-3">
          <p className="text-sm font-medium mb-2">Hotspots</p>
          <div className="flex gap-2 flex-wrap">
            {hotspots.map((hs, idx)=>(
              <button
                key={idx}
                className="px-3 py-2 border border-border rounded-xl bg-mint hover:bg-bg"
                onClick={()=>{
                  // simple jump: set offset to center approximate region
                  setZoom(2);
                  setOffset({x: -hs.x + 60, y: -hs.y + 60});
                }}
              >
                Region {idx+1}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="mt-3 flex gap-2">
        <a href={baseUrl} download className="px-3 py-2 rounded-xl border border-border bg-card hover:bg-mint">Download snapshot</a>
      </div>
    </div>
  );
}
