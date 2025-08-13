import React from 'react';

interface SubmissionControlsProps {
  selectedCount: number;
  onSubmit: () => void;
}

const SubmissionControls: React.FC<SubmissionControlsProps> = ({ selectedCount, onSubmit }) => {
  const isDisabled = selectedCount === 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-t border-slate-200 p-4 z-10">
      <div className="container mx-auto flex items-center justify-between">
        <div className="text-slate-700 font-medium">
          <span className={`text-lg font-bold ${selectedCount > 0 ? 'text-indigo-600' : 'text-slate-500'}`}>
            {selectedCount}
          </span> {selectedCount === 1 ? 'item' : 'items'} selected
        </div>
        <button
          onClick={onSubmit}
          disabled={isDisabled}
          className={`px-6 py-3 text-white font-bold rounded-lg shadow-md transition-all duration-300 ease-in-out transform
            ${isDisabled 
              ? 'bg-slate-300 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5 focus:ring-4 focus:ring-indigo-300'
            }`}
        >
          Submit Selection
        </button>
      </div>
    </div>
  );
};

export default SubmissionControls;