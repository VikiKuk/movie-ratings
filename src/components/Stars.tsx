import StarIcon from "./StarIcon";
export type StarsCount = 0 | 1 | 2 | 3 | 4 | 5;

export interface StarsProps {
  count?: StarsCount; 
}

export default function Stars({ count = 0 }: StarsProps) {
  if (count < 1) return null;

  return (
    <ul className="card-body-stars u-clearfix">
      {Array.from({ length: count }).map((_, i) => (
        <li key={i}>
          <StarIcon />
        </li>
      ))}
    </ul>
  );
}