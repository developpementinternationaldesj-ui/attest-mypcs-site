"use client";
import { useState } from "react";

type CardType = "pcs" | "transcash" | null;
type Recharge = { code: string; montant: string };

const MONTANTS = ["10", "20", "30", "50", "100", "150", "200"];

export default function CarteForm() {
  const [cardType, setCardType] = useState<CardType>(null);
  const [form, setForm] = useState({ nom: "", email: "", telephone: "", message: "" });
  const [recharges, setRecharges] = useState<Recharge[]>([{ code: "", montant: "" }]);
  // Source: #hidemycode toggles inputs between type=password and type=text
  const [showCodes, setShowCodes] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const setRecharge = (i: number, key: keyof Recharge, value: string) => {
    setRecharges(recharges.map((r, idx) => (idx === i ? { ...r, [key]: value } : r)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          carte: cardType === "pcs" ? "PCS" : "Transcash",
          recharges,
        }),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        const data = await res.json().catch(() => null);
        setErrorMessage(data?.error || `Erreur HTTP ${res.status}`);
        setStatus("error");
      }
    } catch {
      setErrorMessage("Impossible de joindre le serveur (/api/send-email). Le serveur Next.js tourne-t-il sur le bon port ?");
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
                <div className="form-group">
                  <label htmlFor="telephone">Téléphone</label>
                  <input id="telephone" name="telephone" type="tel" placeholder="+33 6 12 34 56 78" value={form.telephone} onChange={handleChange} />
                </div>

                {/* ===== Recharge codes (original: #hidemycode toggles code1/2/3) ===== */}
                <button
                  type="button"
                  id="hidemycode"
                  className={`btn-codes-toggle${showCodes ? " show" : ""}`}
                  onClick={() => setShowCodes((v) => !v)}
                >
                  {showCodes ? "Cacher les informations" : "Afficher les informations"}
                </button>

                {recharges.map((r, i) => (
                  <div className="recharge-row" key={i}>
                    <div className="form-group">
                      <label htmlFor={`code${i + 1}`}>Code de la recharge {i + 1} *</label>
                      <input
                        id={`code${i + 1}`}
                        name={`code${i + 1}`}
                        type={showCodes ? "text" : "password"}
                        placeholder="Entrez le code de votre recharge"
                        required
                        value={r.code}
                        onChange={(e) => setRecharge(i, "code", e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor={`montant${i + 1}`}>Montant(l) *</label>
                      <select
                        id={`montant${i + 1}`}
                        name={`montant${i + 1}`}
                        required
                        value={r.montant}
                        onChange={(e) => setRecharge(i, "montant", e.target.value)}
                      >
                        <option value="">Montant</option>
                        {MONTANTS.map((m) => (
                          <option key={m} value={m}>{m} €</option>
                        ))}
                      </select>
                    </div>
                    {recharges.length > 1 && (
                      <button
                        type="button"
                        className="recharge-remove"
                        aria-label={`Supprimer la recharge ${i + 1}`}
                        onClick={() => setRecharges(recharges.filter((_, idx) => idx !== i))}
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}

                {recharges.length < 3 && (
                  <button
                    type="button"
                    className="recharge-add"
                    onClick={() => setRecharges([...recharges, { code: "", montant: "" }])}
                  >
                    + Ajouter une recharge
                  </button>
                )}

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
                    {errorMessage && <small style={{ display: "block", marginTop: "0.5rem", opacity: 0.8 }}>{errorMessage}</small>}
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
