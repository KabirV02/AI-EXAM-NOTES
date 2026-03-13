import React, { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: false,
  theme: "default",
  securityLevel: "loose"
});

const cleanMermaidChart = (diagram) => {
  if (!diagram) return "";

  let clean = diagram;

  // normalize line breaks
  clean = clean.replace(/\r\n/g, "\n");

  // fix case: "graph TD A --> B"
  clean = clean.replace(/^graph\s+(TD|LR|RL|BT)\s+/i, "graph $1\n");

  // ensure graph declaration exists
  if (!clean.trim().startsWith("graph")) {
    clean = "graph TD\n" + clean;
  }

  // break long single lines into separate lines
  clean = clean.replace(/-->/g, "-->\n");

  // remove extra spaces
  clean = clean.replace(/[ ]{2,}/g, " ");

  return clean.trim();
};

const isValidMermaid = (diagram) => {
  if (!diagram) return false;
  if (!diagram.includes("graph")) return false;
  if (!diagram.includes("-->")) return false;
  return true;
};

const fallbackDiagram = `
graph TD
A[Topic Overview] --> B[Key Concept 1]
B --> C[Key Concept 2]
C --> D[Applications]
`;

const repairMermaid = (diagram) => {
  if (!diagram) return "";

  let fixed = diagram;

  // remove broken arrows like "E --"
  fixed = fixed.replace(/[A-Za-z0-9]+\s*--\s*$/gm, "");

  // remove parentheses that break parser
  fixed = fixed.replace(/\((.*?)\)/g, "$1");

  // ensure each node connection is on new line
  fixed = fixed.replace(/([A-Za-z0-9\]])\s*-->/g, "$1\n-->");

  // remove duplicate new lines
  fixed = fixed.replace(/\n{2,}/g, "\n");

  return fixed.trim();
};

const MermaidSetup = ({ diagram }) => {

  const containerRef = useRef(null);

  useEffect(() => {

    let isMounted = true;

    const renderDiagram = async () => {

      if (!containerRef.current) return;

      try {

        const container = containerRef.current;

        // clear container
        container.innerHTML = "";

        let safeChart = cleanMermaidChart(diagram);

        safeChart = repairMermaid(safeChart);

        if (!isValidMermaid(safeChart)) {
          safeChart = fallbackDiagram;
        }

        const uniqueId = `mermaid-${Math.random()
          .toString(36)
          .substring(2, 9)}`;

        const { svg } = await mermaid.render(uniqueId, safeChart);

        // ensure component still mounted
        if (!isMounted || !containerRef.current) return;

        containerRef.current.innerHTML = svg;

      } catch (error) {

        console.error("Mermaid render error:", error);

        if (containerRef.current) {
          containerRef.current.innerHTML =
            "<p class='text-red-500 text-sm'>Unable to render diagram</p>";
        }
      }
    };

    renderDiagram();

    return () => {
      isMounted = false;
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };

  }, [diagram]);

  return (
    <div className="bg-white border rounded-lg p-4 overflow-x-auto shadow-sm">
      <div ref={containerRef}></div>
    </div>
  );
};

export default MermaidSetup;