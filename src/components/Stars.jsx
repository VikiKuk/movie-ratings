import Star from "./Star.jsx";

export default function Stars({ count = 0 }) {
  if (typeof count !== "number" || count < 1 || count > 5) {
    return null;
  }

  const stars = Array.from({ length: count }, (_, i) => <Star key={i} />);

  return <ul className="card-body-stars u-clearfix">{stars}</ul>;
}