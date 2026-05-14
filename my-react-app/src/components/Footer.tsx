import React from 'react'

const Footer: React.FC = () => {
  return (
    <footer className="mt-12 border-t border-neutral-900 py-8">
      <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} G-Play — Free Online Games. Built with React, TypeScript and Tailwind.
      </div>
    </footer>
  )
}

export default Footer
const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 text-center py-6 border-t border-gray-800">
      © 2026 GameStorm. All rights reserved.
    </footer>
  );
};

export default Footer;
