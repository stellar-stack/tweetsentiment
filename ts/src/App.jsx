import { useState } from "react";
import "./App.css";

const APIKEY = "Ysg1IpELM8f2TNd2iVdR2wJxB2HnSKAz"; // rotate later

function App() {
  const [tweet, setTweet] = useState("");
  const [sentiment, setSentiment] = useState("");
  const [loading, setLoading] = useState(false);

  async function getsentiment() {
    if (!tweet) return;

    setLoading(true);

    try {
      const response = await fetch(
        "https://api.apilayer.com/sentiment/analysis",
        {
          method: "POST",
          headers: {
            "Content-Type": "text/plain",
            apikey: APIKEY,
          },
          body: tweet,
        }
      );

      const data = await response.json();
      console.log("API response:", data);

      
      setSentiment(data.sentiment);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <textarea
        placeholder="Enter thy tweet"
        cols="30"
        rows="10"
        value={tweet}
        onChange={(e) => setTweet(e.target.value)}
      />

      <br />

      <button onClick={getsentiment} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze Sentiment"}
      </button>

      {sentiment && <h3>Sentiment: {sentiment}</h3>}
    </>
  );
}

export default App;
