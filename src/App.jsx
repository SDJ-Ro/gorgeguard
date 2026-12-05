import { useState } from "react";
import { parseDependencies } from "./utils/parseDependencies";
import { scanPackages } from "./services/osvService";

function App() {
  const [fileContent, setFileContent] = useState("");
  const [packages, setPackages] = useState([]);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);
  const [isloading, setIsLoading] = useState(false);

  async function handleScan() {
    setError("");
    setResults([]);
  
    try {
      const extracted = parseDependencies(fileContent);
      setPackages(extracted);
      setIsLoading(true);

      // Call the scanpackages function to get vulnerability data
      const data = await scanPackages(extracted);

      const merged = extracted.map((pkg, index) => {
        let vulnerabilities = [];

        if (data.results && data.results[index] && data.results[index].vulns) {
          vulnerabilities = data.results[index].vulns;
        }

        return {
          name: pkg.name,
          version: pkg.version,
          vulnerabilities: vulnerabilities,
        };
      });

      setResults(merged);
    } catch (err) {
      setError(err.message);
      setPackages([]);
    } finally {
      setIsLoading(false);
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

      {results.length > 0 && (
        <pre style={{ textAlign: "left", maxWidth: "600px", margin: "1rem auto", overflowX: "auto" }}>
          {JSON.stringify(results, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default App;