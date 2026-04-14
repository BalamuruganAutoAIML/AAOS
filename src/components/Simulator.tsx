import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Thermometer, Gauge, Zap, Wind, Car as CarIcon, Power } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';

import { cn } from '@/lib/utils';

export function Simulator() {
  const [speed, setSpeed] = useState(0);
  const [temp, setTemp] = useState(22);
  const [gear, setGear] = useState('P');
  const [battery, setBattery] = useState(85);
  const [hvacOn, setHvacOn] = useState(true);

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#1a1a1a] rounded-[40px] p-8 shadow-2xl border-[12px] border-[#2a2a2a] relative overflow-hidden">
      {/* Screen Reflection */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      <div className="relative z-10 grid grid-cols-12 gap-8">
        {/* Left Side: Vehicle Status */}
        <div className="col-span-4 space-y-6">
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">VHAL Properties</span>
              <Badge variant="outline" className="text-green-400 border-green-400/30 bg-green-400/10">Live</Badge>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Gauge className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-gray-300">Vehicle Speed</span>
                </div>
                <span className="mono-value text-white">{speed} km/h</span>
              </div>
              <Slider 
                value={[speed]} 
                onValueChange={(v) => setSpeed(v[0])} 
                max={240} 
                step={1} 
                className="py-2"
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Thermometer className="w-4 h-4 text-orange-400" />
                  <span className="text-sm text-gray-300">Cabin Temp</span>
                </div>
                <span className="mono-value text-white">{temp}°C</span>
              </div>
              <Slider 
                value={[temp]} 
                onValueChange={(v) => setTemp(v[0])} 
                min={16}
                max={30} 
                step={0.5} 
                className="py-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex flex-col items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="text-[10px] uppercase text-gray-500">Battery</span>
              <span className="text-xl font-bold text-white">{battery}%</span>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex flex-col items-center gap-2">
              <Wind className={cn("w-5 h-5 transition-colors", hvacOn ? "text-blue-400" : "text-gray-600")} />
              <span className="text-[10px] uppercase text-gray-500">HVAC</span>
              <button 
                onClick={() => setHvacOn(!hvacOn)}
                className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-all",
                  hvacOn ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-400"
                )}
              >
                {hvacOn ? "On" : "Off"}
              </button>
            </div>
          </div>
        </div>

        {/* Center: Main Display */}
        <div className="col-span-8 bg-black/40 rounded-3xl border border-white/5 p-8 flex flex-col items-center justify-center relative">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-8">
            {['P', 'R', 'N', 'D'].map(g => (
              <button 
                key={g}
                onClick={() => setGear(g)}
                className={cn(
                  "text-lg font-bold transition-all",
                  gear === g ? "text-blue-500 scale-125" : "text-gray-600 hover:text-gray-400"
                )}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="text-center space-y-2">
            <motion.div 
              key={speed}
              initial={{ scale: 0.9, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-8xl font-display font-bold text-white tracking-tighter"
            >
              {speed}
            </motion.div>
            <div className="text-sm uppercase tracking-[0.3em] text-gray-500 font-bold">Kilometers per hour</div>
          </div>

          <div className="absolute bottom-8 w-full px-12 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                <CarIcon className="w-6 h-6 text-gray-400" />
              </div>
              <div>
                <div className="text-[10px] uppercase text-gray-500 font-bold">Vehicle State</div>
                <div className="text-xs text-white font-medium">System Nominal</div>
              </div>
            </div>
            
            <div className="flex gap-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
        <div className="flex gap-6">
          <button className="text-gray-500 hover:text-white transition-colors"><Power className="w-5 h-5" /></button>
          <div className="w-px h-5 bg-white/10" />
          <span className="text-xs text-gray-500 font-mono">VHAL_VERSION: 2.0.4-STABLE</span>
        </div>
        <div className="text-xs text-gray-500 font-mono">12:45 PM</div>
      </div>
    </div>
  );
}
