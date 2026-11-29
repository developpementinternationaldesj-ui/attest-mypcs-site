import CarteForm from "./components/CarteForm";

export default function HomePage() {
  return (
    <>
      {/* ===== HEADER / NAVBAR ===== */}
      <header className="main-header">
        <nav className="navbar">
          <div className="nav-item">
            <a href="#attester" className="btn-primary">Attester ma recharge</a>
          </div>
          {/* Logo PCS SVG */}
          <a className="navbar-brand" href="/">
            <svg xmlns="http://www.w3.org/2000/svg" width="98.08" height="21.29" viewBox="0 0 98.08 21.29">
              <g transform="translate(0 0)">
                <g>
                  <path d="M48.719,229.031a3.105,3.105,0,0,1-3.1-3.1V210.845a3.1,3.1,0,0,1,3.1-3.1H73.853a3.107,3.107,0,0,1,3.1,3.1v5.85a3.106,3.106,0,0,1-3.1,3.1H50.858a1.427,1.427,0,1,1,0-2.854H73.853a.252.252,0,0,0,.251-.25v-5.85a.251.251,0,0,0-.251-.248H48.719a.252.252,0,0,0-.252.248v15.083a.252.252,0,0,0,.252.25,1.426,1.426,0,0,1,0,2.853Z" transform="translate(-45.616 -207.741)" fill="#de2314"/>
                  <path d="M328.786,229.031H303.648a3.107,3.107,0,0,1-3.1-3.1V210.845a3.106,3.106,0,0,1,3.1-3.1h25.138a3.1,3.1,0,0,1,3.1,3.1,1.426,1.426,0,1,1-2.853,0,.25.25,0,0,0-.25-.248H303.648a.251.251,0,0,0-.248.248v15.083a.252.252,0,0,0,.248.25h25.138a.251.251,0,0,0,.25-.25,1.426,1.426,0,1,1,2.853,0,3.105,3.105,0,0,1-3.1,3.1Z" transform="translate(-267.179 -207.741)" fill="#de2314"/>
                </g>
                <g transform="translate(66.739)">
                  <path d="M583.7,216.945H558.567a.25.25,0,0,1-.251-.25v-5.85a.249.249,0,0,1,.251-.248H583.7a.25.25,0,0,1,.25.248,1.427,1.427,0,1,0,2.854,0,3.109,3.109,0,0,0-3.1-3.1H558.567a3.107,3.107,0,0,0-3.1,3.1v5.85a3.106,3.106,0,0,0,3.1,3.1H583.7a.249.249,0,0,1,.25.247v5.882a.251.251,0,0,1-.25.25H558.567a.25.25,0,0,1-.251-.25,1.427,1.427,0,0,0-2.854,0,3.108,3.108,0,0,0,3.1,3.1H583.7a3.11,3.11,0,0,0,3.1-3.1v-5.882A3.109,3.109,0,0,0,583.7,216.945Z" transform="translate(-555.463 -207.741)" fill="#de2314"/>
                </g>
              </g>
            </svg>
          </a>
          <div className="mainnav-collapse">
            <ul className="navbar-nav">
              <li><a href="/" className="nav-link">Accueil</a></li>
              <li><a href="#faq" className="nav-link">Aide</a></li>
              <li><a href="https://www.recharge.fr/carte-pcs" className="nav-link" target="_blank" rel="noopener noreferrer">Acheter</a></li>
              <li><a href="#attester" className="nav-link">Attester ma recharge</a></li>
              <li><a href="#contact" className="nav-link">Contact</a></li>
            </ul>
          </div>
        </nav>
      </header>

      <main>
        {/* ===== HERO SECTION ===== */}
        <div className="section-wave">
          <div className="hero-container">
            <div>
              <h1 className="hero-title">
                Attester votre coupon PCS<br />
                <span style={{ color: "#de2314" }}>#LaVieAvec</span> PCS
              </h1>
              <p className="hero-subtitle">Sécurisé, rapide &amp; fiable</p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
                <a className="btn-primary" href="https://www.recharge.fr/carte-pcs" target="_blank" rel="noopener noreferrer">
                  Acheter un coupon !
                </a>
                <a className="btn-outline" href="#attester">
                  Attester ma recharge
                </a>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <img
                className="hero-image"
                src="https://attest-mypcs.com/wp-content/themes/pcs/dist/images/HomeCartes.df57afad.png"
                alt="Carte PCS MasterCard"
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
                a: "Attestation de vos recharges/coupons PCS : Le Pack est prêt à l'emploi. Activez votre carte prépayée PCS par téléphone ou internet en quelques minutes seulement. Utilisez-la tout de suite après pour régler vos achats en magasin ou en ligne comme avec une carte bleue classique."
              },
              {
                q: "Attestez vos Coupons En 1 Min – recevez un SMS et un mail de confirmation",
                a: "Attester votre coupon vous permet d'être sûr que votre recharge est valide et n'a pas été utilisé au préalable. Elle vous garantit une bonne utilisation pour vos rechargements, vos achats, vos paiements de factures ainsi que pour beaucoup d'autres services."
              },
              {
                q: "Avant de procéder à l'attestation",
                a: "Avant de procéder à l'attestation de vos tickets, il vous faut d'abord les acheter dans un bureau tabac. Le serveur central communique en temps réel le statut des coupons vérifiés à savoir s'ils sont bloqués, s'ils sont utilisés ou pas et enfin s'ils disposent d'un solde positif."
              },
              {
                q: "Pourquoi Attester mon coupon ?",
                a: "Attester votre coupon PCS vous garantit que votre recharge est valide et opérationnelle avant toute utilisation. C'est une sécurité indispensable pour éviter les mauvaises surprises lors de vos transactions."
              },
              {
                q: "Où acheter un coupon PCS ?",
                a: "Les coupons PCS sont disponibles dans tous les bureaux de tabac agréés en France, ainsi que sur le site officiel recharge.fr. Choisissez le montant qui vous convient : 10€, 20€, 30€, 50€, 100€, 150€ ou 200€."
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

        {/* ===== SECTION CONTACT ===== */}
        <section id="contact" style={{ background: "#f9f9f9", padding: "4rem 0" }}>
          <div className="section-container" style={{ textAlign: "center" }}>
            <h2 className="section-title">Nous contacter</h2>
            <p className="section-subtitle">Une question ? Notre équipe est là pour vous aider.</p>
            <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap" }}>
              <div style={{ textAlign: "center", padding: "1.5rem", background: "#fff", borderRadius: "12px", minWidth: "200px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📧</div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 0.3rem" }}>E-mail</h3>
                <p style={{ color: "#666", fontSize: "0.9rem", margin: 0 }}>support@attest-mypcs.com</p>
              </div>
              <div style={{ textAlign: "center", padding: "1.5rem", background: "#fff", borderRadius: "12px", minWidth: "200px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⏰</div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 0.3rem" }}>Horaires</h3>
                <p style={{ color: "#666", fontSize: "0.9rem", margin: 0 }}>Lun – Ven : 9h – 18h</p>
              </div>
              <div style={{ textAlign: "center", padding: "1.5rem", background: "#fff", borderRadius: "12px", minWidth: "200px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔒</div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 0.3rem" }}>Sécurité</h3>
                <p style={{ color: "#666", fontSize: "0.9rem", margin: 0 }}>Connexion 100% sécurisée SSL</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer>
        <div className="footer-container">
          <div className="footer-col">
            <h4>attest-mypcs.com</h4>
            <p style={{ fontSize: "0.9rem", lineHeight: "1.6", maxWidth: "250px" }}>
              Attestez vos recharges PCS MasterCard en toute sécurité. Service officiel d&apos;attestation de coupons PCS.
            </p>
          </div>
          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><a href="/">Accueil</a></li>
              <li><a href="#attester">Attester ma recharge</a></li>
              <li><a href="#faq">Aide</a></li>
              <li><a href="https://www.recharge.fr/carte-pcs" target="_blank" rel="noopener noreferrer">Acheter un coupon</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Informations</h4>
            <ul>
              <li><a href="#">Mentions légales</a></li>
              <li><a href="#">Politique de confidentialité</a></li>
              <li><a href="#">Conditions d&apos;utilisation</a></li>
              <li><a href="#">Politique de cookies</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>À propos de PCS</h4>
            <ul>
              <li><a href="https://www.mypcs.fr" target="_blank" rel="noopener noreferrer">Site officiel PCS</a></li>
              <li><a href="https://www.recharge.fr/carte-pcs" target="_blank" rel="noopener noreferrer">Acheter une carte PCS</a></li>
              <li><a href="#">Carte PCS MasterCard</a></li>
              <li><a href="#">Avantages PCS</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} attest-mypcs.com – Tous droits réservés. Site non officiel de vérification de coupons PCS.</p>
        </div>
      </footer>
    </>
  );
}
