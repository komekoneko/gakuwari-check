import type { Spot } from "../types/index";
import judgementLabel from "../constants";
import { judgementText } from "../constants";
import formatPrice from "../utils";

type SpotDetailProps = {
  spot: Spot;
};

const SpotDetail = ({ spot }: SpotDetailProps) => {
  return (
    <>
      <h2>{spot.nameJp}</h2>
      <p>
        {judgementLabel[spot.judgement]} {judgementText[spot.judgement]}
      </p>
      <p>通常料金：{formatPrice(spot.regularPrice, spot.currency)}</p>
      {spot.studentPrice !== undefined && (
        <p>学生料金：{formatPrice(spot.studentPrice, spot.currency)}</p>
      )}
      <p>
        必要な物：
        {spot.requirements.length === 0 ? "不要" : spot.requirements.join("、")}
      </p>
    </>
  );
};

export default SpotDetail;
