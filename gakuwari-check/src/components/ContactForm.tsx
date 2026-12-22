import { useState, type SubmitEvent } from "react";
import { spots } from "../data/spots";

const ENDPOINT = "https://formspree.io/f/xvkrwoqr";
type Status = "idle" | "sending" | "success" | "error";

function ContactForm() {
  const [type, setType] = useState("info");
  const [spotName, setSpotName] = useState("");
  const [message, setMessage] = useState("");
  const [visitedAt, setVisitedAt] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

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
        setVisitedAt("");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact">
      <h2 className="contact-title">情報を送る</h2>
      <p className="contact-sub">
        現地で確認した学割の情報や、追加してほしい都市・名所を教えてください。
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field-label">種類</span>
          <select
            name="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="info">情報提供</option>
            <option value="fix">誤りの指摘</option>
            <option value="request">都市・名所の追加リクエスト</option>
            <option value="other">その他</option>
          </select>
        </label>

        <label className="field">
          <span className="field-label">名所（任意）</span>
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

        <label className="field">
          <span className="field-label">内容（必須）</span>
          <textarea
            name="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>

        <label className="field">
          <span className="field-label">訪れた時期（任意）</span>
          <input
            type="month"
            name="visitedAt"
            value={visitedAt}
            onChange={(e) => setVisitedAt(e.target.value)}
          />
        </label>

        <label className="field">
          <span className="field-label">
            メールアドレス（任意・返信が必要な場合）
          </span>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <button
          type="submit"
          className="contact-submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "送信中…": "送信する"}
        </button>
        {status === "success" && (
            <p className="contact-status success">送信しました。ありがとうございます！</p>
        )}
        {status === "error" && (
            <p className="contact-status error">送信に失敗しました。時間をおいてもう一度お試しください。</p>
        )}
      </form>
    </section>
  );
}

export default ContactForm;
