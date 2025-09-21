import dynamic from "next/dynamic";

// Dynamically import viewer so it only runs on client
const SeadragonViewer = dynamic(() => import("../components/SeadragonViewer"), { ssr: false });

export default function Home() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <SeadragonViewer dataset="earth" />
    </div>
  );
}
