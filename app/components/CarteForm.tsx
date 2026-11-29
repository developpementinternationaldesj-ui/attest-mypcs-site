"use client";
import { useState } from "react";

type CardType = "pcs" | "transcash" | null;

export default function CarteForm() {
  const [cardType, setCardType] = useState<CardType>(null);
  const [form, setForm] = useState({ nom: "", email: "", telephone: "", montant: "", code: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, carte: cardType === "pcs" ? "PCS" : "Transcash" }),
      });
      if (res.ok) setStatus("success");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="carte-section" id="attester">
      <div className="carte-container">
        <h2 className="carte-title">Attester ma recharge</h2>
        <p className="carte-subtitle">Choisissez votre type de carte puis remplissez le formulaire pour attester votre coupon en toute sécurité.</p>

        {status === "success" ? (
          <div className="form-success">
            ✅ Votre demande a bien été envoyée ! Vous recevrez une confirmation par e-mail sous peu.
          </div>
        ) : (
          <>
            {/* ===== STEP 0 : card type choice ===== */}
            <div className="card-choice" role="radiogroup" aria-label="Type de carte">
              <button
                type="button"
                className={`card-choice-card${cardType === "pcs" ? " is-selected" : ""}`}
                onClick={() => setCardType("pcs")}
              >
                <span className="card-choice-name">PCS</span>
                <span className="card-choice-desc">Coupon / carte PCS Mastercard</span>
              </button>
              <button
                type="button"
                className={`card-choice-card${cardType === "transcash" ? " is-selected" : ""}`}
                onClick={() => setCardType("transcash")}
              >
                <span className="card-choice-name">Transcash</span>
                <span className="card-choice-desc">Ticket / recharge Transcash</span>
              </button>
            </div>

            {cardType !== null && (
              <form onSubmit={handleSubmit}>
                <p className="card-choice-current">
                  Carte sélectionnée : <b>{cardType === "pcs" ? "PCS" : "Transcash"}</b>{" "}
                  <button type="button" className="card-choice-change" onClick={() => setCardType(null)}>
                    (modifier)
                  </button>
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                  <div className="form-group">
                    <label htmlFor="nom">Nom complet *</label>
                    <input id="nom" name="nom" type="text" placeholder="Jean Dupont" required value={form.nom} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Adresse e-mail *</label>
                    <input id="email" name="email" type="email" placeholder="jean@exemple.fr" required value={form.email} onChange={handleChange} />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                  <div className="form-group">
                    <label htmlFor="telephone">Téléphone</label>
                    <input id="telephone" name="telephone" type="tel" placeholder="+33 6 12 34 56 78" value={form.telephone} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="montant">Montant du coupon *</label>
                    <select id="montant" name="montant" required value={form.montant} onChange={handleChange}>
                      <option value="">Choisissez un montant</option>
                      <option value="10">10 €</option>
                      <option value="20">20 €</option>
                      <option value="30">30 €</option>
                      <option value="50">50 €</option>
                      <option value="100">100 €</option>
                      <option value="150">150 €</option>
                      <option value="200">200 €</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="code">Code du coupon *</label>
                  <input id="code" name="code" type="text" placeholder="Entrez le code de votre coupon" required value={form.code} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message / Informations complémentaires</label>
                  <textarea id="message" name="message" placeholder="Décrivez votre demande..." value={form.message} onChange={handleChange} />
                </div>
                <button type="submit" className="btn-submit" disabled={status === "loading"}>
                  {status === "loading" ? "Envoi en cours..." : "Attester ma recharge"}
                </button>
                {status === "error" && (
                  <div className="form-error">
                    ❌ Une erreur est survenue. Veuillez réessayer ou nous contacter directement.
                  </div>
                )}
              </form>
            )}
          </>
        )}
      </div>
    </section>
  );
}
