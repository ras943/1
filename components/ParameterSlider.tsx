
import React from 'react';

interface ParameterSliderProps {
  label: string;
  description: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

const ParameterSlider: React.FC<ParameterSliderProps> = ({
  label,
  description,
  value,
  min,
  max,
  step,
  onChange,
}) => {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <div>
          <label className="font-semibold text-slate-200">{label}</label>
          <p className="text-sm text-slate-400">{description}</p>
        </div>
        <span className="font-mono bg-slate-700 text-slate-200 px-2.5 py-1 rounded-md text-sm">
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
      />
    </div>
  );
};

export default ParameterSlider;
