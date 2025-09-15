
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center md:text-left">
      <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-indigo-500 to-indigo-600 text-transparent bg-clip-text">
        AI Text Generator Pro
      </h1>
      <p className="mt-2 text-slate-400 max-w-2xl mx-auto md:mx-0">
        Craft compelling content with the power of AI. Enter a prompt, adjust the parameters, and watch creativity unfold.
      </p>
    </header>
  );
};

export default Header;
