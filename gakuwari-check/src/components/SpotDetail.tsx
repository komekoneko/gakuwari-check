import type { Spot } from "../types";
import judgementLabel from "../constants";
import { judgementText } from "../constants";
import formatPrice from "../utils";

type SpotDetailProps = {
  spot: Spot;
  onClose: () => void;
};

const SpotDetail = ({ spot, onClose }: SpotDetailProps) => {
  return (
    <section className="detail">
      <button className="modal-close" onClick={onClose} aria-label="閉じる">×</button>
      <h2>{spot.nameJp}</h2>
      <p className={`judgement judgement-${spot.judgement}`}>
        {judgementLabel[spot.judgement]} {judgementText[spot.judgement]}
      </p>
      <p className="price">
        {spot.judgement === "free"? (
        "入場料： 無料"
        ): (
        <>通常料金：{formatPrice(spot.regularPrice, spot.currency)}</>
        )}
      </p>
      {spot.studentPrice !== undefined && (
        <p className="price">
          学生料金：{formatPrice(spot.studentPrice, spot.currency)}
        </p>
      )}
      <p>
        必要な物：
        {spot.requirements.length === 0 ? "不要" : spot.requirements.join("、")}
      </p>
      {spot.condition && <p className="condition">{spot.condition}</p>}
      <p>
        <a href={spot.officialUrl} target="_blank" rel="noopener noreferrer">
          公式サイト
        </a>
      </p>
      <p className="checked-at">確認日：{spot.checkedAt}</p>
      <p className="note">最新の情報は公式サイトで確認してください</p>
    </section>
  );
};

export default SpotDetail;