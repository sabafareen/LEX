import React, { useEffect, useState } from 'react';

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="splash-screen">
      <div className="splash-icon">
        <i className="ti ti-scale" />
      </div>
      <div className="splash-text">LexMatch</div>
      <div className="splash-subtext">Legal Expert Finder</div>
    </div>
  );
}

