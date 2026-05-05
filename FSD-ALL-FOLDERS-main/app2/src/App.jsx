import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const y = [2024, 2025, 2026, 2027];
  const c = { name: "KIET", location: "Ghaziabad" };
  return (
    <>
    <footer year={y} company={c} />
    <card>
      <h2>Product:</h2>
      <p>Description:</p>
      <p>Price:</p>
    </card>
    </>
  )
}

export default App;
