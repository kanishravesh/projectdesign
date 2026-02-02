import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';


mermaid.initialize({
  startOnLoad: false,
  theme: 'base', 
  themeVariables: {
    primaryColor: '#3B82F6', 
    edgeLabelBackground: '#ffffff',
    tertiaryColor: '#f1f5f9',
  },
  securityLevel: 'loose',
});

const Mermaid = ({ chart }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const runMermaid = async () => {
      if (!chart || !containerRef.current) return;

      try {
        // 1. Reset the container to plain text first
        containerRef.current.removeAttribute('data-processed');
        containerRef.current.innerHTML = chart;
        
        // 2. Tell Mermaid to find this specific element and render it
        await mermaid.run({
          nodes: [containerRef.current]
        });
      } catch (error) {
        console.error('Mermaid failed to render:', error);
        // If it fails, the raw text remains visible so you can see what's wrong
      }
    };

    // Small delay ensures DOM is ready
    const timeout = setTimeout(runMermaid, 0);
    return () => clearTimeout(timeout);
  }, [chart]);

  return (
    <div className="flex justify-center w-full">
     
      <div 
        key={chart} 
        ref={containerRef} 
        className="mermaid text-left bg-white p-4 rounded-xl overflow-x-auto"
      />
    </div>
  );
};

export default Mermaid;