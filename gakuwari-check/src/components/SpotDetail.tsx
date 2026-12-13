import type { Spot } from "../types/index";
import judgementLabel from "../constants";
import { judgementText } from "../constants";
import formatPrice from "../utils";

type SpotDetailProps = {
    spot: Spot;
}

const SpotDetail = ({ spot }: SpotDetailProps) => {
    return(
        <>
        <h2>{spot.nameJp}</h2>
        <p>{judgementLabel[spot.judgement]} {judgementText[spot.judgement]}</p>
        <p>{formatPrice(spot.regularPrice, spot.currency)}</p>
        </>
    );
}

export default SpotDetail;