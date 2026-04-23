"use client";

import React from 'react';

export const AuthPortal = ({ children }: { children: React.ReactNode }) => {
  return (
    <a 
      href="https://unstop.com" 
      target="_blank" 
      rel="noopener noreferrer"
      className="contents cursor-pointer"
    >
      {children}
    </a>
  );
};
