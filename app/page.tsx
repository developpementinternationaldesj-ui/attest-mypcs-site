import CarteForm from "./components/CarteForm";
import Header from "./components/Header";

export default function HomePage() {
  return (
    <>
      {/* ===== HEADER / NAVBAR ===== */}
      <Header />

      <main>
        {/* ===== HERO SECTION ===== */}
        <div className="section-wave">
          <div className="hero-blob" aria-hidden="true" />
          <div className="hero-container">
            <div>
              <h1 className="hero-title">
                <span className="hero-title-intro">Attester votre coupon PCS</span>
                <span className="hero-title-main">#LaVieAvec PCS</span>
              </h1>
              <p className="hero-subtitle">Sécurisé, rapide &amp; fiable</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", alignItems: "flex-start" }}>
                <a className="btn-primary" href="https://www.recharge.fr/carte-pcs" target="_blank" rel="noopener noreferrer">
                  Acheter un coupon !
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="trustpilot-link">
                  <img
                    src="https://attest-mypcs.com/wp-content/themes/pcs/dist/images/trustpilot_clear.4fdda769.svg"
                    alt="Avis TrustPilot"
                    className="trustpilot-img"
                  />
                </a>
              </div>
            </div>
            <div className="hero-illustration-wrap">
              <img
                className="hero-image"
                src="/hero-illustration.svg"
                alt="Illustration carte PCS, fusée et personnage"
              />
            </div>
          </div>
        </div>

        {/* ===== TOUT SIMPLEMENT SECTION ===== */}
        <section>
          <div className="section-container">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }}>
              <div>
                <h2 className="section-title" style={{ textAlign: "left" }}>Tout simplement</h2>
                <ul className="listing" style={{ marginTop: "1.5rem" }}>
                  <li>
                    <b>Acheter</b>
                    Dans les bureaux de tabac ou en ligne
                  </li>
                  <li>
                    <b>Attester</b>
                    Attestez vos coupons du PCS en toute sécurité sur notre site
                  </li>
                  <li>
                    <b>Recharger</b>
                    Je gère mon compte en totale autonomie
                  </li>
                </ul>
                <a className="btn-outline" href="#faq">En savoir plus</a>
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <img
                  src="https://attest-mypcs.com/wp-content/themes/pcs/dist/images/HomeCartes.df57afad.png"
                  alt="PCS Card"
                  style={{ width: "100%", maxWidth: "400px", objectFit: "contain" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===== PLUS QU'UNE SIMPLE CARTE ===== */}
        <section className="bg-green">
          <div className="section-container" style={{ paddingTop: "4rem", paddingBottom: "4rem" }}>
            <h2 className="section-title">Plus qu&apos;une simple carte</h2>
            <p className="section-subtitle">Aucune contrainte, Attestez vos coupons du PCS en toute sécurité !</p>

            <div className="list-media">
              {[
                { img: "https://attest-mypcs.com/wp-content/uploads/2019/10/ouvert_a_tous-.png", label: "Accessible à tous et sans conditions de revenus" },
                { img: "https://attest-mypcs.com/wp-content/uploads/2019/10/pas-de_decouvert.png", label: "Zéro découvert" },
                { img: "https://attest-mypcs.com/wp-content/uploads/2019/10/sans_banque_ni_engagement.png", label: "Une carte sans compte bancaire et sans engagement" },
                { img: "https://attest-mypcs.com/wp-content/uploads/2019/10/une_carte_securisee.png", label: "Attestez votre recharge" },
                { img: "https://attest-mypcs.com/wp-content/uploads/2019/10/paiement_sans_contact.png", label: "Rapide et sécurisé" },
                { img: "https://attest-mypcs.com/wp-content/uploads/2019/10/autonome_jamais_seul.png", label: "Autonome mais jamais seul.e" },
              ].map((item, i) => (
                <figure key={i}>
                  <img src={item.img} alt={item.label} />
                  <figcaption><h3>{item.label}</h3></figcaption>
                </figure>
              ))}
            </div>

            <div style={{ textAlign: "center" }}>
              <a className="btn-outline" href="#attester">Plus sur les avantages</a>
            </div>
          </div>
        </section>

        {/* ===== COMMENT CA MARCHE ===== */}
        <section>
          <div className="section-container">
            <h2 className="section-title">Comment ça marche&nbsp;?</h2>
            <p className="section-subtitle">Si simple d&apos;utiliser une carte de paiement rechargeable</p>

            <ul className="list-step">
              {[
                { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/buy.bcd92c53.svg", label: "J'achète ma carte de paiement en bureau de tabac ou sur le site internet" },
                { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/card.60131d82.svg", label: "J'active ma carte prépayée par SMS" },
                { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/account.53ce62ce.svg", label: "Avec une pièce d'identité je crée mon compte" },
                { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/account.53ce62ce.svg", label: "J'achète ma recharge et je la vérifie" },
                { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/recharge.810c1bdb.svg", label: "Je recharge ma carte par virement, carte bancaire ou en espèces" },
                { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/account2.9a09ae72.svg", label: "Je gère mon compte en totale autonomie" },
              ].map((step, i) => (
                <li key={i}>
                  <figure className="fig">
                    <img src={step.img} alt={step.label} />
                    <figcaption className="cap">{step.label}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>

            <div style={{ textAlign: "center" }}>
              <a className="btn-outline" href="#attester">Mes premiers pas</a>
            </div>
          </div>
        </section>

        {/* ===== FAQ SECTION ===== */}
        <section id="faq" style={{ background: "#f9f9f9" }}>
          <div className="faq-section">
            <h2 className="section-title">Questions fréquentes</h2>
            <p className="section-subtitle" style={{ marginBottom: "2rem" }}>Tout ce que vous devez savoir sur l&apos;attestation PCS</p>

            {[
              {
                q: "Comment Attester mon coupon PCS ?",
                a: "Attestation de vos recharges/coupons PCS : Le Pack est prêt à l'emploi. Activez votre carte prépayée PCS par téléphone ou internet en quelques minutes seulement. Utilisez-la tout de suite après pour régler vos achats en magasin ou en ligne comme avec une carte bleue classique. Attestation de vos recharges/coupons en toute sécurité sur ce site officiel."
              },
              {
                q: "Attestez vos Coupons En 1 Min recevez un sms et un mail de confirmation",
                a: "Attester votre coupon vous permet d'être sûr que votre recharge est valide et n'a pas été utilisé au préalable. Elle vous garantie une bonne utilisation pour vos rechargements, vos achats, vos paiements de factures ainsi que pour beaucoup d'autres services."
              },
              {
                q: "Avant de procéder à l'attestation",
                a: "Avant de procéder à l'attestation de vos tickets, il vous faut d'abord les acheter dans un bureau tabac. Le serveur central communique en temps réel le statut des coupons vérifiés à savoir s'ils sont bloqués, s'ils sont utilisés ou pas et enfin s'ils disposent d'un solde positif. Une recharge peut être authentique et ne pas passer l'attestation car le solde serait déjà épuisé. Attester un code est juste de s'assurer de son état fonctionnel."
              },
              {
                q: "Pourquoi Attester mon coupon ?",
                a: "L'attestation votre coupon vous permet d'être sûr que votre recharge est authentique et n'a pas été utilisé au préalable. Elle vous garantie une bonne utilisation pour vos rechargements, vos achats, vos paiements de factures ainsi que pour beaucoup d'autres services."
              },
              {
                q: "Qui peut utiliser la carte PCS Mastercard ?",
                a: "Toute personne âgée de plus de 18 ans. Pour les mineurs âgés de plus de 13 ans qui veulent utiliser la carte, elle doit appartenir à l'un de leurs parents. Son représentant légal sera déclaré responsable de l'utilisation que le mineur fait de sa carte PCS Mastercard. Aucune vérification sur votre situation personnelle ne sera demandée. Les seuls documents à fournir sont un justificatif d'identité et de domicile si vous désirez devenir Premium."
              },
            ].map((item, i) => (
              <details key={i} className="accordion-card">
                <summary className="accordion-header">
                  {item.q}
                  <span>▾</span>
                </summary>
                <div className="accordion-body">{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        {/* ===== FORMULAIRE CARTE ===== */}
        <CarteForm />
      </main>

      {/* ===== FOOTER ===== */}
      <footer id="contact">
        <div className="footer-container">
          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><a href="/">Accueil</a></li>
              <li><a href="https://www.recharge.fr/carte-pcs" target="_blank" rel="noopener noreferrer">Acheter</a></li>
              <li><a href="#attester">Recharger</a></li>
              <li><a href="#faq">Aide</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>attest-mypcs.com</h4>
            <ul>
              <li><a href="#attester">Attestez</a></li>
              <li><a href="#attester">Attester ma recharge</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Service Client</h4>
            <p style={{ fontSize: "0.95rem", lineHeight: "1.6", margin: "0 0 1.5rem" }}>
              9h à 19h du Lundi au Vendredi<br />
              et de 10h à 17h le Samedi<br />
              (hors jours fériés)
            </p>
          </div>
          <div className="footer-col">
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-start" }}>
              <a href="#attester" className="btn-primary">Attester ma recharge</a>
              <a href="mailto:support@attest-mypcs.com" className="btn-outline" style={{ borderColor: "#fff", color: "#fff" }}>
                Nous contacter
              </a>
            </div>
          </div>
        </div>

        <div className="footer-legal" style={{ textAlign: "center" }}>
          <p style={{ margin: 0 }}>
            La carte de paiement prépayée PCS Mastercard est émise par PFS Card Services (Ireland) Limited en vertu d&apos;une licence de Mastercard.
            PFS Card Services (Ireland) Limited, qui exerce ses activités sous le nom de PCSIL, est autorisée et réglementée en tant qu&apos;émetteur de
            monnaie électronique par la Banque centrale d&apos;Irlande sous le numéro d&apos;enregistrement C175999. Siège social : EML Payments, 2nd Floor
            La Vallee House, Upper Dargle Road, Bray, Co. Wicklow, Ireland. Numéro d&apos;enregistrement des sociétés : 590062. PCS® Prepaid Cash Services
            est une marque de CreaCard SAS. ©
          </p>
        </div>

        <div className="footer-bottom">
          <p>© 2019 - {new Date().getFullYear()} - attest-mypcs.com, Tous droits réservés</p>
          <p style={{ marginTop: "0.5rem" }}>Site non officiel de vérification de coupons PCS.</p>
        </div>
      </footer>
    </>
  );
}
