import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const body = await req.json();
    const { nom, email, telephone, montant, code, message, carte } = body;

    if (!nom || !email || !montant || !code) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants' },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: 'Attest PCS <onboarding@resend.dev>',
      to: [process.env.MAIL_DESTINATION || 'developpementinternationaldesj@gmail.com'],
      subject: `Attestation PCS - ${nom} - ${montant}€`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #de2314; border-bottom: 2px solid #de2314; padding-bottom: 10px;">
            Nouvelle demande d'attestation PCS
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="background: #f5f5f5;">
              <td style="padding: 10px; font-weight: bold; width: 40%;">Type de carte</td>
              <td style="padding: 10px; font-weight: bold;">${carte || 'Non précisé'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Nom complet</td>
              <td style="padding: 10px;">${nom}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Email</td>
              <td style="padding: 10px;">${email}</td>
            </tr>
            <tr style="background: #f5f5f5;">
              <td style="padding: 10px; font-weight: bold;">Téléphone</td>
              <td style="padding: 10px;">${telephone || 'Non renseigné'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Montant du coupon</td>
              <td style="padding: 10px; color: #de2314; font-size: 18px; font-weight: bold;">${montant}€</td>
            </tr>
            <tr style="background: #f5f5f5;">
              <td style="padding: 10px; font-weight: bold;">Code coupon</td>
              <td style="padding: 10px; font-family: monospace; font-size: 16px;">${code}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Message</td>
              <td style="padding: 10px;">${message || 'Aucun message'}</td>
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
