import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "attest-mypcs.com | Attestez vos recharges PCS MasterCard en toute sécurité",
  description: "Attestez vos recharges PCS MasterCard en toute sécurité. Le Pack est prêt à l'emploi.",
  keywords: "attestation pcs, attester coupon pcs, vérification recharge pcs, PCS MasterCard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat+Alternates:wght@400;500;600;700;800&family=Roboto:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
