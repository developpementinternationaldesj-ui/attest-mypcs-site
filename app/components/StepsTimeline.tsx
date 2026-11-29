"use client";
import { useEffect, useRef } from "react";

const STEPS = [
  { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/buy.bcd92c53.svg", label: "J'achète ma carte de paiement en bureau de tabac ou sur le site internet" },
  { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/card.60131d82.svg", label: "J'active ma carte prépayée par SMS" },
  { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/account.53ce62ce.svg", label: "Avec une pièce d'identité je crée mon compte" },
  { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/account.53ce62ce.svg", label: "J'achète ma recharge et je la vérifie" },
  { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/recharge.810c1bdb.svg", label: "Je recharge ma carte par virement, carte bancaire ou en espèces" },
  { img: "https://attest-mypcs.com/wp-content/themes/pcs/dist/images/account2.9a09ae72.svg", label: "Je gère mon compte en totale autonomie" },
];

/*
  Original behavior: each <li> gets .in-view when scrolled into the viewport,
  which retracts the white curtain on the gradient card (.fig:after)
  and pops the step icon in (.fig img).
*/
export default function StepsTimeline() {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll("li");
    if (!items || items.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    items.forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <ul className="list-step section-content" ref={ref}>
      {STEPS.map((step, i) => (
        <li key={i} className="js-step-overlay">
          <figure className="fig">
            <img src={step.img} alt="Attestez de vos coupons du PCS en toute sécurité" />
            <figcaption className="cap">{step.label}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
