import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plane, Truck, Warehouse, Navigation, MapPin, 
  Signal, ShieldCheck, Search, Loader2, Globe, Sparkles 
} from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin, useMap } from '@vis.gl/react-google-maps';

interface HubDetail {
  id: string;
  name: string;
  type: string;
  activeRiders: number;
  sortedToday: number;
  carbonSaved: string;
  status: 'online' | 'busy';
  coordinates: { x: number; y: number }; // For SVG Map view
  lat: number;   // For Google Maps view
  lng: number;   // For Google Maps view
  description: string;
}

const BANGLADESH_HUBS: HubDetail[] = [
  {
    id: "hub-dhaka",
    name: "Dhaka Central Sorting Gateway",
    type: "Air & Land Transit Port",
    activeRiders: 412,
    sortedToday: 18450,
    carbonSaved: "1,240 kg",
    status: "online",
    coordinates: { x: 50, y: 45 },
    lat: 23.8103,
    lng: 90.4125,
    description: "Main universal sorting node with active drone-carrying trucks and city-wide express routers."
  },
  {
    id: "hub-chatgola",
    name: "Chattogram Maritime Cargo Terminal",
    type: "Seaport Fulfillment Port",
    activeRiders: 289,
    sortedToday: 12400,
    carbonSaved: "850 kg",
    status: "online",
    coordinates: { x: 72, y: 75 },
    lat: 22.3353,
    lng: 91.8331,
    description: "Major deep-sea freight terminal processing high-bulk container imports for direct cargo pipeline routing."
  },
  {
    id: "hub-sylhet",
    name: "Sylhet North-East Express Port",
    type: "Express Heliport Port",
    activeRiders: 134,
    sortedToday: 4120,
    carbonSaved: "290 kg",
    status: "busy",
    coordinates: { x: 74, y: 25 },
    lat: 24.8949,
    lng: 91.8687,
    description: "High-priority cargo transfer station optimizing tea-estate transport and mountainous terrain dispatches."
  },
  {
    id: "hub-khulna",
    name: "Khulna River Delta Sorting Unit",
    type: "Micro-Storage & River transit Bay",
    activeRiders: 92,
    sortedToday: 2450,
    carbonSaved: "180 kg",
    status: "online",
    coordinates: { x: 28, y: 70 },
    lat: 22.8200,
    lng: 89.5500,
    description: "Delta-wide speedboat sorting system integrating eco-friendly river courier networks and sub-warehouses."
  },
  {
    id: "hub-rajshahi",
    name: "Rajshahi Northern Cold Chain Hub",
    type: "Refrigerated Terminal Center",
    activeRiders: 105,
    sortedToday: 3100,
    carbonSaved: "220 kg",
    status: "online",
    coordinates: { x: 22, y: 34 },
    lat: 24.3745,
    lng: 88.6042,
    description: "Specialized climate-stable fulfillment center routing metropolitan fresh inventory and fast-moving retail items."
  }
];

// Map controller to handle panning to searched address / lat lng
function MapController({ center, zoom }: { center: google.maps.LatLngLiteral; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    if (map && center) {
      map.panTo(center);
    }
  }, [map, center]);
  return null;
}

export default function CoverageMap() {
  const [selectedHub, setSelectedHub] = useState<HubDetail>(BANGLADESH_HUBS[0]);
  const [viewMode, setViewMode] = useState<'google' | 'vector'>('vector');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchMsg, setSearchMsg] = useState('');
  const [customMarker, setCustomMarker] = useState<{ lat: number; lng: number; name: string } | null>(null);
  
  // Default Map center: Dhaka, Bangladesh
  const [mapCenter, setMapCenter] = useState<google.maps.LatLngLiteral>({ lat: 23.8103, lng: 90.4125 });
  const [mapZoom, setMapZoom] = useState(8);

  const GOOGLE_MAPS_API_KEY =
    (typeof process !== 'undefined' && process?.env ? process.env.GOOGLE_MAPS_PLATFORM_KEY : '') ||
    (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
    '';

  const hasValidKey = Boolean(GOOGLE_MAPS_API_KEY) && GOOGLE_MAPS_API_KEY !== 'YOUR_API_KEY';

  // Automatically start with Google Maps if key is valid
  useEffect(() => {
    if (hasValidKey) {
      setViewMode('google');
    }
  }, [hasValidKey]);

  // Click handler to zoom and center on a hub in Google Maps
  const handleHubSelect = (hub: HubDetail) => {
    setSelectedHub(hub);
    setMapCenter({ lat: hub.lat, lng: hub.lng });
    setMapZoom(11);
  };

  // Worldwide Search Address Geocoding Handler
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setSearchMsg('');

    // If using Google Maps & live key, do a real Geocode search worldwide
    if (viewMode === 'google' && hasValidKey && (window as any).google) {
      try {
        const google = (window as any).google;
        const geocoder = new google.maps.Geocoder();
        geocoder.geocode({ address: searchQuery }, (results: any, status: any) => {
          setIsSearching(false);
          if (status === 'OK' && results[0]) {
            const loc = results[0].geometry.location;
            const newCenter = { lat: loc.lat(), lng: loc.lng() };
            setMapCenter(newCenter);
            setMapZoom(12);
            setCustomMarker({
              lat: loc.lat(),
              lng: loc.lng(),
              name: results[0].formatted_address || searchQuery
            });
            setSearchMsg(`Succesfully routed cargo terminal ticket to: ${results[0].formatted_address}`);
          } else {
            setSearchMsg('Location not found of World routes. Please check spelling.');
          }
        });
      } catch (err) {
        setIsSearching(false);
        setSearchMsg('Live lookup error. Fallback query activated.');
      }
    } else {
      // Mock Vector search
      setTimeout(() => {
        setIsSearching(false);
        const queryLower = searchQuery.toLowerCase();
        
        // Find if they typed any specific BD cities
        const match = BANGLADESH_HUBS.find(h => 
          h.name.toLowerCase().includes(queryLower) || 
          h.type.toLowerCase().includes(queryLower) ||
          h.id.toLowerCase().includes(queryLower)
        );

        if (match) {
          setSelectedHub(match);
          setSearchMsg(`Found hub: ${match.name}! (Centering SVG Map coordinates)`);
        } else {
          setSearchMsg(`Global route ticket created for "${searchQuery}". Complete secure terminal routing setup.`);
        }
      }, 600);
    }
  };

  return (
    <section id="coverage" className="py-24 bg-slate-50 text-slate-800 relative overflow-hidden border-b border-slate-100 font-sans">
      {/* Visual background overlays */}
      <div className="absolute inset-0 bg-slate-50 opacity-90" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center space-x-1.5 text-xs font-bold tracking-widest text-[#FF5733] bg-orange-100 px-3.5 py-1.5 rounded-full uppercase shadow-sm">
            <Signal className="w-4 h-4 text-[#FF5733]" />
            <span>Interactive Node Topology</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-6 text-slate-900">
            Worldwide Delivery & Bangladesh Hubs
          </h2>
          <p className="text-slate-500 mt-4 text-sm max-w-xl mx-auto font-semibold">
            By default centered in Bangladesh, our smart routing network is fully global. Use the worldwide query input below to route anywhere on Earth.
          </p>
        </div>

        {/* Worldwide Geocoder Search Bar */}
        <div className="max-w-3xl mx-auto mb-8 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search any city globally (e.g. Dhaka, Chittagong, New York, Singapore, London)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-[#FF5733] rounded-full text-xs font-semibold focus:outline-none transition-all text-slate-800 placeholder-slate-400"
                id="map-seach-input"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSearching}
              className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold rounded-full text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center space-x-2 shrink-0 shadow-sm"
              id="btn-map-search-submit"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <Globe className="w-3.5 h-3.5" />
                  <span>Geocode Location</span>
                </>
              )}
            </motion.button>
          </form>

          {searchMsg && (
            <motion.p 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] font-bold text-orange-600 mt-3 pl-2 flex items-center space-x-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{searchMsg}</span>
            </motion.p>
          )}
        </div>

        {/* Mode Switcher */}
        <div className="flex justify-center mb-8 gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setViewMode('vector')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer ${
              viewMode === 'vector'
                ? 'bg-slate-900 text-white'
                : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200'
            }`}
            id="map-toggle-vector"
          >
            Sovereign Topological Map
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setViewMode('google');
            }}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer flex items-center space-x-1.5 ${
              viewMode === 'google'
                ? 'bg-[#FF5733] text-white'
                : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200'
            }`}
            id="map-toggle-google"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Live Google Maps</span>
          </motion.button>
        </div>

        {/* Map and Details Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Map canvas frame */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 p-4 relative flex flex-col min-h-[400px] sm:min-h-[480px] shadow-xl shadow-slate-100/50 overflow-hidden">
            
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 pb-3 border-b border-slate-100 uppercase tracking-wider mb-2">
              <span>METRO_ZONE: BD_WORLD_ROUTING</span>
              <span className="text-[#FF5733] flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5733] animate-ping" />
                <span>{BANGLADESH_HUBS.length} Smart Terminals online</span>
              </span>
            </div>

            {viewMode === 'google' ? (
              // GOOGLE MAPS PANEL
              <div className="flex-1 w-full relative rounded-2xl overflow-hidden min-h-[300px]">
                {hasValidKey ? (
                  <APIProvider apiKey={GOOGLE_MAPS_API_KEY} version="weekly">
                    <div className="w-full h-full min-h-[340px] relative">
                      <Map
                        center={mapCenter}
                        defaultCenter={{ lat: 23.8103, lng: 90.4125 }}
                        zoom={mapZoom}
                        mapId="DEMO_MAP_ID"
                        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                        style={{ width: '100%', height: '100%', minHeight: '344px' }}
                      >
                        <MapController center={mapCenter} zoom={mapZoom} />

                        {/* Bangladesh Hubs Advanced Markers */}
                        {BANGLADESH_HUBS.map((hub) => (
                          <AdvancedMarker
                            key={hub.id}
                            position={{ lat: hub.lat, lng: hub.lng }}
                            onClick={() => handleHubSelect(hub)}
                            title={hub.name}
                          >
                            <Pin 
                              background={selectedHub.id === hub.id ? "#FF5733" : "#333"} 
                              borderColor="#fff" 
                              glyphColor="#fff"
                            />
                          </AdvancedMarker>
                        ))}

                        {/* Worldwide Searched Address Marker */}
                        {customMarker && (
                          <AdvancedMarker
                            position={{ lat: customMarker.lat, lng: customMarker.lng }}
                            title={customMarker.name}
                          >
                            <Pin background="#10B981" glyphColor="#fff" />
                          </AdvancedMarker>
                        )}
                      </Map>
                    </div>
                  </APIProvider>
                ) : (
                  // Elegant prompt with toggle so user doesn't get blocked
                  <div className="flex flex-col items-center justify-center p-8 bg-slate-900 text-white rounded-2xl h-full absolute inset-0 text-center min-h-[340px]">
                    <div className="bg-amber-500/10 text-amber-500 p-2.5 rounded-full mb-3">
                      <ShieldCheck className="w-6 h-6 animate-pulse" />
                    </div>
                    <h3 className="text-sm font-bold tracking-tight text-white uppercase">Google Maps API Key Required</h3>
                    <p className="text-[11px] text-slate-300 max-w-sm mt-2 leading-relaxed">
                      To load live interactive Google Maps, register a key and enter it to the platform Secrets container.
                    </p>
                    <div className="mt-4 text-left text-[10px] bg-slate-800 p-3 rounded-xl max-w-sm text-slate-400 space-y-1 font-mono leading-normal">
                      <p className="text-white font-sans font-bold mb-1">To connect your API Key:</p>
                      <p>1. Open <strong className="text-white">Settings</strong> (⚙️ gear icon, top-right panel)</p>
                      <p>2. Select <strong className="text-white">Secrets</strong> tab</p>
                      <p>3. Add name: <code className="text-[#FF5733]">GOOGLE_MAPS_PLATFORM_KEY</code></p>
                      <p>4. Paste your key and press Enter to save and build automatically.</p>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() => setViewMode('vector')}
                      className="mt-5 px-5 py-2.5 bg-[#FF5733] hover:bg-[#E64A19] text-white rounded-full text-[10px] uppercase tracking-widest font-extrabold cursor-pointer"
                    >
                      Use Sovereign Vector Map instead
                    </motion.button>
                  </div>
                )}
              </div>
            ) : (
              // HIGH-FIDELITY VECTOR TOPOLOGY SVG VIEWER
              <div className="flex-1 w-full relative rounded-2xl bg-slate-950 border border-slate-900 p-3 flex flex-col justify-between overflow-hidden min-h-[300px]">
                {/* SVG Connecting paths */}
                <div className="absolute inset-4 pointer-events-none opacity-40 z-0">
                  <svg className="w-full h-full text-orange-500/35" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {/* Graph Grid connectivities representing Bangladesh dispatch corridors */}
                    <path d="M 50 45 L 72 75" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                    <path d="M 50 45 L 74 25" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                    <path d="M 50 45 L 28 70" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                    <path d="M 50 45 L 22 34" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                    
                    <path d="M 22 34 L 28 70" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
                    <path d="M 28 70 L 72 75" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
                  </svg>
                </div>

                {/* Grid Dot Overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1.2px,transparent_1.2px)] bg-[size:16px_16px] pointer-events-none" />

                {/* Coordinates Label */}
                <div className="absolute top-4 left-4 font-mono text-[8px] text-slate-500 tracking-wider">
                  SENSORS: METROPOLITAN_EPSG_SLA
                </div>

                {/* Bangladesh Interactive Nodes */}
                <div className="relative flex-1 min-h-[300px]">
                  {BANGLADESH_HUBS.map((hub) => (
                    <button
                      key={hub.id}
                      onClick={() => handleHubSelect(hub)}
                      style={{ left: `${hub.coordinates.x}%`, top: `${hub.coordinates.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none focus:ring-0 cursor-pointer z-10"
                      title={hub.name}
                      id={`hub-node-${hub.id}`}
                    >
                      {/* Interactive ring locator */}
                      <span className={`absolute -inset-4 rounded-full opacity-30 transition-all duration-300 ${
                        selectedHub.id === hub.id 
                          ? 'bg-[#FF5733] scale-125 animate-ping' 
                          : 'bg-orange-500/5 group-hover:bg-orange-500/15'
                      }`} />

                      <div className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 shadow-sm ${
                        selectedHub.id === hub.id
                          ? 'bg-[#FF5733] text-white border-[#FF5733] scale-110 shadow-lg shadow-orange-500/20'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-[#FF5733] hover:border-[#FF5733] hover:bg-slate-950'
                      }`}>
                        {hub.id === 'hub-dhaka' ? (
                          <Plane className="w-4 h-4" />
                        ) : hub.id === 'hub-chatgola' ? (
                          <Warehouse className="w-4 h-4" />
                        ) : (
                          <Navigation className="w-4 h-4" />
                        )}
                      </div>
                      
                      {/* Fast Tag overlay */}
                      <span className="hidden sm:block absolute top-7 left-1/2 -translate-x-1/2 bg-slate-950/95 text-[7px] text-slate-400 border border-slate-800 font-bold px-1 py-0.5 rounded uppercase leading-none whitespace-nowrap opacity-60 group-hover:opacity-100 transition-opacity">
                        {hub.name.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Bottom Legend layout */}
                <div className="flex items-center justify-between text-[9px] font-bold text-slate-500 border-t border-slate-900 pt-2 uppercase tracking-wider z-10">
                  <span className="flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5733]" />
                    <span>Selected Cargo Hub Hub Terminal</span>
                  </span>
                  <span>Active Delta Grid</span>
                </div>
              </div>
            )}

            {/* Legend indicators */}
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 border-t border-slate-100 pt-3 uppercase tracking-wider">
              <span className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FF5733]" />
                <span>Selected Port Station</span>
              </span>
              <span>GPS/EPSG:Bangladesh Express Routing API</span>
            </div>
          </div>

          {/* Connected Hub statistics display board */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-100 p-8 flex flex-col justify-between shadow-xl shadow-slate-100/50">
            <div>
              {/* Type tag */}
              <div className="flex items-center space-x-2 text-[10px] uppercase tracking-wider font-extrabold text-[#FF5733]">
                <MapPin className="w-4 h-4 animate-bounce" />
                <span>{selectedHub.type}</span>
              </div>

              {/* Hub Title */}
              <h3 className="text-xl font-extrabold text-slate-900 mt-3">{selectedHub.name}</h3>

              {/* Status bullet */}
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-slate-50 text-[10px] text-slate-500 border border-slate-200 mt-4 font-bold uppercase tracking-wider">
                <span className={`w-1.5 h-1.5 rounded-full ${selectedHub.status === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                <span className="capitalize">{selectedHub.status}</span>
              </div>

              {/* Description box */}
              <p className="text-xs text-slate-500 font-semibold mt-4 leading-relaxed bg-slate-50 border border-slate-100/50 p-3.5 rounded-2xl">
                {selectedHub.description}
              </p>

              <hr className="border-slate-100 my-6" />

              {/* Specific Metrics */}
              <div className="space-y-4">
                {/* Metric item */}
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Region Couriers</span>
                  <span className="text-xs text-slate-800">{selectedHub.activeRiders} dispatchers</span>
                </div>
                {/* Metric item */}
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Packages Scanned (Today)</span>
                  <span className="text-xs text-slate-800">{selectedHub.sortedToday.toLocaleString()} parcels</span>
                </div>
                {/* Metric item */}
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Carbon Reductions (Target)</span>
                  <span className="text-xs text-emerald-600 font-bold">{selectedHub.carbonSaved}</span>
                </div>
              </div>

              <hr className="border-slate-100 my-6" />

              <div className="p-4 bg-[#F0FDF4] rounded-2xl border border-emerald-100 text-xs flex items-start space-x-3.5 leading-relaxed">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-slate-600 font-semibold">This terminal processes cargo in full compliance with next-day Bangladesh parcel routing metrics, matching 99.8% ETA criteria.</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) {
                  const top = el.offsetTop - 85;
                  window.scrollTo({ top, behavior: 'smooth' });
                }
              }}
              className="w-full mt-8 py-4 bg-[#FF5733] hover:bg-[#E64A19] text-white text-xs uppercase tracking-widest font-extrabold rounded-full shadow-md shadow-orange-500/10 hover:shadow-lg hover:shadow-orange-500/25 active:scale-95 transition-all text-center cursor-pointer"
              id="btn-map-hub-contact"
            >
              Route From This Hub
            </motion.button>
          </div>

        </div>

      </div>
    </section>
  );
}
