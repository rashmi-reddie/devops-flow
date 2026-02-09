import { useState } from "react";

function App() {
  const [repoUrl, setRepoUrl] = useState("");
  const [status, setStatus] = useState("Idle");

  const handleDeploy = async () => {
    setStatus("Deploying...");
    await fetch("/api/deploy", { method: "POST" });
    setStatus("Pipeline Active");
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>DevOps-Flow Dashboard</h1>
      <input
        type="text"
        placeholder="GitHub Repo URL"
        onChange={(e) => setRepoUrl(e.target.value)}
        style={{ width: "300px", padding: "10px" }}
      />
      <button
        onClick={handleDeploy}
        style={{ marginLeft: "10px", padding: "10px" }}
      >
        Trigger Deployment
      </button>
      <div style={{ marginTop: "20px" }}>
        <strong>Current Status:</strong> {status}
      </div>
    </div>
  );
}
export default App;
