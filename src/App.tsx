import Stars from "./components/Stars";

export default function App() {
  return (
    <div className="app">
      <h1>Рейтинг фильмов</h1>
      <Stars count={5} />
      <Stars count={3} />
      <Stars count={0} />
    </div>
  );
}