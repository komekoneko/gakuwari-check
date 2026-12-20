import { spots } from "../data/spots";

const ENDPOINT = "https://formspree.io/f/xvkrwoqr";

function ContactForm() {
  return (
    <section id="contact" className="contact">
      <h2 className="contact-title">情報を送る</h2>
      <p className="contact-sub">
        現地で確認した学割の情報や、追加してほしい都市・名所を教えてください。
      </p>

      <form className="contact-form">
        <label className="field">
          <span className="field-label">種類</span>
          <select name="type">
            <option value="info">情報提供</option>
            <option value="fix">誤りの指摘</option>
            <option value="request">都市・名所の追加リクエスト</option>
            <option value="other">その他</option>
          </select>
        </label>

        <label className="field">
          <span className="field-label">名所（任意）</span>
          <select name="spot">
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
          <textarea name="message" rows={5} />
        </label>

        <label className="field">
          <span className="field-label">訪れた時期（任意）</span>
          <input type="month" name="visitedAt" />
        </label>

        <label className="field">
          <span className="field-label">メールアドレス（任意・返信が必要な場合）</span>
          <input type="email" name="email" />
        </label>

        <button type="submit" className="contact-submit">
          送信する
        </button>
      </form>
    </section>
  );
}

export default ContactForm;