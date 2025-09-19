import React, { useState, useEffect } from "react";

export default function AvisoTemporizado() {
  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisivel(false);
    }, 3000);

    // limpeza do efeito ao desmontar
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {visivel && (
        <div style={{ 
          padding: "10px", 
          background: "#4caf50", 
          color: "white", 
          borderRadius: "5px", 
          textAlign: "center" 
        }}>
          Bem-vindo!
        </div>
      )}
    </>
  );
}
