import { useState, type SubmitEvent } from "react";
import { spots } from "../data/spots";
import { useSearchParams } from "react-router";

const ENDPOINT = "https://formspree.io/f/xvkrwoqr";
type Status = "idle" | "sending" | "success" | "error";

const TYPES = [
  { value: "info", label: "情報提供" },
  { value: "fix", label: "誤りの指摘" },
  { value: "request", label: "都市・名所の追加リクエスト" },
  { value: "other", label: "その他" },
];

const now = new Date();
const THIS_YEAR = now.getFullYear();
const CURRENT_MONTH = now.getMonth() + 1;

const YEARS = Array.from(
  { length: THIS_YEAR - 2020 + 1 },
  (_, i) => THIS_YEAR - i,
);
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

function ContactForm() {
  const [searchParams] = useSearchParams();
  const spotId = searchParams.get("spot");
  const [type, setType] = useState(searchParams.get("type") ?? "info");
  const [spotName, setSpotName] = useState(
    spots.find((spot) => spot.id === spotId)?.nameJp ?? "",
  );
  const [message, setMessage] = useState("");
  const [visitedYear, setVisitedYear] = useState("");
  const [visitedMonth, setVisitedMonth] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const visitedAt = visitedYear
    ? `${visitedYear}年${visitedMonth ? `${visitedMonth}月` : ""}`
    : "";

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (message.trim() === "") {
      return;
    }
    setStatus("sending");

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          type,
          spot: spotName,
          message,
          visitedAt,
          email,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setType("info");
        setSpotName("");
        setMessage("");
        setVisitedMonth("");
        setVisitedYear("");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="contact-card">
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="field">
          <span className="field-label">お問い合わせの種類</span>
          <div className="type-tabs">
            {TYPES.map((t) => (
              <button
                key={t.value}
                type="button"
                className={`type-tab ${type === t.value ? "active" : ""}`}
                aria-pressed={type === t.value}
                onClick={() => setType(t.value)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field-row">
          <label className="field">
            <span className="field-label">
              名所<span className="field-optional">任意</span>
            </span>
            <select
              name="spot"
              value={spotName}
              onChange={(e) => setSpotName(e.target.value)}
            >
              <option value="">選択しない</option>
              {spots.map((spot) => (
                <option key={spot.id} value={spot.nameJp}>
                  {spot.nameJp}
                </option>
              ))}
            </select>
          </label>

          <div className="field">
            <span className="field-label">
              訪れた時期<span className="field-optional">任意</span>
            </span>
            <div className="date-selects">
              <select
                value={visitedYear}
                onChange={(e) => {
                  setVisitedYear(e.target.value);
                  if (
                    e.target.value === String(THIS_YEAR) &&
                    Number(visitedMonth) > CURRENT_MONTH
                  ) {
                    setVisitedMonth("");
                  }
                }}
                aria-label="訪れた年"
              >
                <option value="">年</option>
                {YEARS.map((year) => (
                  <option value={year} key={year}>
                    {year}年
                  </option>
                ))}
              </select>
              <select
                value={visitedMonth}
                onChange={(e) => setVisitedMonth(e.target.value)}
                aria-label="訪れた月"
              >
                <option value="">月</option>
                {MONTHS.filter((month) =>
                  visitedYear === String(THIS_YEAR)
                    ? month <= CURRENT_MONTH
                    : true,
                ).map((month) => (
                  <option key={month} value={month}>
                    {month}月
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <label className="field">
          <span className="field-label">
            内容<span className="field-required">必須</span>
          </span>
          <textarea
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="例：サグラダ・ファミリアの窓口で日本の学生証を見せたら、学生料金で入れました"
          />
        </label>

        <label className="field">
          <span className="field-label">
            メールアドレス<span className="field-optional">任意</span>
          </span>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@mail.com"
          />
          <p className="field-hint">返信が必要な場合のみ入力してください</p>
        </label>

        {status === "success" && (
          <p className="contact-status success">
            送信しました。ありがとうございます！
          </p>
        )}
        {status === "error" && (
          <p className="contact-status error">
            送信に失敗しました。時間をおいてもう一度お試しください。
          </p>
        )}

        <div className="contact-footer">
          <p className="contact-note">
            いただいた情報は、内容を確認したうえでサイトに反映します。
            <br />
            メールアドレスは返信以外には使用しません。
          </p>
          <button
            type="submit"
            className="contact-submit"
            disabled={status === "sending" || message.trim() === ""}
          >
            {status === "sending" ? "送信中…" : "送信する"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;
