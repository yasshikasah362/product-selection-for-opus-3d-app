import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
        Available Products 
      </h1>
      <p className="mt-4 text-lg text-slate-800">
        Choose products below to be added to your OPUS3D inventory.
      </p>
    </header>
  );
};

export default Header;