import { useState } from "react";
import { parseDependencies } from "./utils/parseDependencies";

function App() {
  const [fileContent, setFileContent] = useState("");
  const [packages, setPackages] = useState([]);
  const [error, setError] = useState("");

  function handleScan() {
    setError("");
    try {
      const extracted = parseDependencies(fileContent);
      setPackages(extracted);
      console.log("Extracted packages:", extracted);
    } catch (err) {
      setError(err.message);
      setPackages([]);
    }
  }

  return (
    <div>
      <h1>GorgeGuard</h1>
      <p>npm Dependency Vulnerability Triage Dashboard</p>

      <textarea
        rows="10"
        cols="50"
        placeholder="Paste your package-lock.json or package.json here..."
        value={fileContent}
        onChange={(e) => setFileContent(e.target.value)}
      />

      <br />

      <button onClick={handleScan}>Scan Dependencies</button>

      {error && <p>{error}</p>}

      {packages.length > 0 && (<p>Found {packages.length} packages. Check the console to inspect them.</p>)}
    </div>
  );
}

export default App;