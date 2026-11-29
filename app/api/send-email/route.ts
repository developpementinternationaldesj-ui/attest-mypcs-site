import { Resend } from 'resend';
import { NextResponse } from 'next/server';

type Recharge = { code?: string; montant?: string };

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const body = await req.json();
    const { nom, email, telephone, message, carte } = body;
    const recharges: Recharge[] = Array.isArray(body.recharges) ? body.recharges : [];
    const validRecharges = recharges.filter((r) => r && r.code && r.montant);

    if (!nom || !email || validRecharges.length === 0) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants' },
        { status: 400 }
      );
    }

    const totalMontant = validRecharges.reduce((sum, r) => sum + (Number(r.montant) || 0), 0);

    const rechargeRows = validRecharges
      .map(
        (r, i) => `
            <tr style="background: ${i % 2 === 0 ? '#f5f5f5' : '#ffffff'};">
              <td style="padding: 10px; font-weight: bold;">Recharge ${i + 1}</td>
              <td style="padding: 10px; font-family: monospace; font-size: 16px;">
                ${escapeHtml(String(r.code))} — <b style="color: #de2314;">${escapeHtml(String(r.montant))}€</b>
              </td>
            </tr>`
      )
      .join('');

    const { data, error } = await resend.emails.send({
      from: 'Attest PCS <onboarding@resend.dev>',
      to: [process.env.MAIL_DESTINATION || 'developpementinternationaldesj@gmail.com'],
      subject: `Attestation ${carte || 'PCS'} - ${nom} - ${totalMontant}€`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #de2314; border-bottom: 2px solid #de2314; padding-bottom: 10px;">
            Nouvelle demande d'attestation ${escapeHtml(String(carte || 'PCS'))}
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="background: #f5f5f5;">
              <td style="padding: 10px; font-weight: bold; width: 40%;">Type de carte</td>
              <td style="padding: 10px; font-weight: bold;">${escapeHtml(String(carte || 'Non précisé'))}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Nom complet</td>
              <td style="padding: 10px;">${escapeHtml(String(nom))}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Email</td>
              <td style="padding: 10px;">${escapeHtml(String(email))}</td>
            </tr>
            <tr style="background: #f5f5f5;">
              <td style="padding: 10px; font-weight: bold;">Téléphone</td>
              <td style="padding: 10px;">${escapeHtml(String(telephone || 'Non renseigné'))}</td>
            </tr>
            ${rechargeRows}
            <tr>
              <td style="padding: 10px; font-weight: bold;">Total</td>
              <td style="padding: 10px; color: #de2314; font-size: 18px; font-weight: bold;">${totalMontant}€</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Message</td>
              <td style="padding: 10px;">${escapeHtml(String(message || 'Aucun message'))}</td>
            </tr>
          </table>
          <p style="color: #666; font-size: 12px; margin-top: 20px;">
            Reçu via attest-mypcs — ${new Date().toLocaleString('fr-FR')}
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'Échec envoi email' }, { status: 500 });
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error('Server error:', err);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
