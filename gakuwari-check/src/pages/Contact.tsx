import ContactForm from "../components/ContactForm";

function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <h1 className="page-hero-title">お問い合わせ</h1>
          <p className="page-hero-sub">
            現地で確認した学割の情報や、間違いの指摘、追加してほしい都市・名所を送ってください。
          </p>
        </div>
      </section>

      <main className="main">
        <ContactForm />
      </main>
    </>
  );
}

export default Contact;
