import type { Spot } from "../types";
import formatPrice from "../utils";
import { photos } from "../data/photos";
import judgementLabel, { judgementText } from "../constants";

type Props = {
  spot: Spot;
  onSelect: (spot: Spot) => void;
};

const cardPrice = (spot: Spot): string => {
  if (spot.judgement === "free") {
    return "無料";
  }
  if (spot.studentPrice !== undefined) {
    return `学生 ${formatPrice(spot.studentPrice, spot.currency)}`;
  }
  return formatPrice(spot.regularPrice, spot.currency);
};

const SpotCard = ({ spot, onSelect }: Props) => {
  return (
    <li className="spot-card" onClick={() => onSelect(spot)}>
      {photos[spot.id] && (
        <img
          className="spot-photo"
          src={photos[spot.id].src}
          alt={spot.nameJp}
          loading="lazy"
        />
      )}
      <div className="spot-card-main">
        <span className="spot-name">{spot.nameJp}</span>
        <span className={`badge badge-${spot.judgement}`}>
          {judgementLabel[spot.judgement]} {judgementText[spot.judgement]}
        </span>
      </div>
      <span className="spot-price">{cardPrice(spot)}</span>
    </li>
  );
};

export default SpotCard;
