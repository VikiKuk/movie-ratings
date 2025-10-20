import Stars from "./components/Stars.jsx";

export default function App() {
  return (
    <div className="app">
      <h1>Рейтинг фильмов</h1>
      <Stars count={5} />
      <Stars count={3} />
      <Stars count={0} />
      <Stars count={8} />
      <Stars count={"a"} />
    </div>
  );
}