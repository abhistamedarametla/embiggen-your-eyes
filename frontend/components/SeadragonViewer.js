import { useEffect, useRef, useState } from "react";

export default function SeadragonViewer({ dataset }) {
  const viewerRef = useRef(null);
  const osdRef = useRef(null);
  const [labels, setLabels] = useState([]);
  const [currentImage, setCurrentImage] = useState(dataset); // Earth or Mars

  useEffect(() => {
    let OpenSeadragon;
    import("openseadragon").then((module) => {
      OpenSeadragon = module.default;

      if (!osdRef.current && viewerRef.current) {
        osdRef.current = OpenSeadragon({
          element: viewerRef.current,
          prefixUrl: "https://openseadragon.github.io/openseadragon/images/",
          showNavigator: true,
          defaultZoomLevel: 1,
          minZoomLevel: 0.5,
          maxZoomLevel: 10,
        });

        osdRef.current.addHandler("canvas-click", function (event) {
          const viewportPoint = osdRef.current.viewport.pointFromPixel(event.position);
          const labelText = prompt("Enter label text:");
          if (labelText) {
            const newLabel = {
              id: Date.now(),
              text: labelText,
              x: viewportPoint.x,
              y: viewportPoint.y,
            };
            setLabels((prev) => [...prev, newLabel]);
          }
        });

        // Load initial image
        osdRef.current.open({
          type: "image",
          url: `/${currentImage}.jpg`,
        });
      }
    });
  }, []);

  // Function to switch images
  const switchImage = (imgName) => {
    if (!osdRef.current) return;
    setCurrentImage(imgName);
    osdRef.current.open({
      type: "image",
      url: `/${imgName}.jpg`,
    });
    setLabels([]); // Reset labels on new image
  };

  const zoomIn = () => osdRef.current?.viewport.zoomBy(1.2).applyConstraints();
  const zoomOut = () => osdRef.current?.viewport.zoomBy(0.8).applyConstraints();
  const reset = () => osdRef.current?.viewport.goHome();

  const renderLabels = () => {
    if (!osdRef.current) return [];
    return labels.map((label) => {
      const pixel = osdRef.current.viewport.pixelFromPoint({ x: label.x, y: label.y });
      return (
        <div
          key={label.id}
          style={{
            position: "absolute",
            left: pixel.x,
            top: pixel.y,
            background: "rgba(255,0,0,0.7)",
            color: "white",
            padding: "2px 6px",
            borderRadius: "4px",
            fontSize: "12px",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }}
        >
          {label.text}
        </div>
      );
    });
  };

  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
      {/* Fixed Title */}
      <h1
        style={{
          position: "fixed",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          color: "white",
          background: "rgba(0,0,0,0.5)",
          padding: "10px 20px",
          borderRadius: "10px",
          fontSize: "32px",
          zIndex: 1000,
        }}
      >
        Embiggen Your Eyes
      </h1>

      <div ref={viewerRef} style={{ width: "100%", height: "100%", background: "black" }} />

      {/* Controls */}
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "10px",
          background: "rgba(0,0,0,0.5)",
          padding: "8px 12px",
          borderRadius: "8px",
          zIndex: 1000,
        }}
      >
        <button onClick={zoomIn} style={btnStyle}>
          🔍 +
        </button>
        <button onClick={zoomOut} style={btnStyle}>
          🔍 -
        </button>
        <button onClick={reset} style={btnStyle}>
          ⤾ Reset
        </button>
        <button onClick={() => switchImage("earth")} style={btnStyle}>
          🌍 Earth
        </button>
        <button onClick={() => switchImage("mars")} style={btnStyle}>
          🔴 Mars
        </button>
      </div>

      {renderLabels()}
    </div>
  );
}

const btnStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};
