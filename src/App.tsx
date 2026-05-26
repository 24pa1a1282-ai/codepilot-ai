import { useState } from "react";
import { analyzeCode } from "./services/gemini";
import "./index.css";

function App() {
  const [code, setCode] = useState("");
  const [response, setResponse] = useState("");

  async function handleAnalyze() {
    if (!code) return;

    setResponse("Analyzing code...");

    try {
      const result = await analyzeCode(code);
      setResponse(result);
    } catch  {
      setResponse("Something went wrong.");
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">

      <h1 className="text-4xl font-bold mb-6">
        AI Developer Workspace
      </h1>

      <div className="bg-gray-900 p-6 rounded-xl w-full max-w-2xl shadow-lg">

        <textarea
          className="w-full h-48 p-4 rounded-lg bg-black border border-gray-700 text-white"
          placeholder="Paste your code here..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button
          onClick={handleAnalyze}
          className="mt-4 bg-cyan-500 hover:bg-cyan-600 text-black px-6 py-2 rounded-lg font-semibold"
        >
          Analyze Code
        </button>

        {response && (
          <div className="mt-6 bg-black p-4 rounded-lg border border-gray-700 whitespace-pre-wrap">
            {response}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;