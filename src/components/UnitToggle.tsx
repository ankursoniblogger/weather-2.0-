import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleUnit } from '../store/uiSlice';

const UnitToggle: React.FC = () => {
    const dispatch = useAppDispatch();
    const unit = useAppSelector((state) => state.ui.unit);

    return (
        <button
            onClick={() => dispatch(toggleUnit())}
            className="flex items-center bg-slate-200 rounded-full p-1 w-14 cursor-pointer transition-colors hover:bg-slate-300"
            aria-label="Toggle Unit"
        >
            <div
                className={`w-6 h-6 rounded-full shadow-sm flex items-center justify-center text-xs font-bold transition-transform transform ${unit === 'fahrenheit' ? 'translate-x-7 bg-blue-500 text-white' : 'translate-x-0 bg-white text-slate-700'
                    }`}
            >
                {unit === 'celsius' ? '°C' : '°F'}
            </div>
        </button>
    );
};

export default UnitToggle;
