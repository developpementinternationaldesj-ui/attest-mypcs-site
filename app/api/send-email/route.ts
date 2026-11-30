import { Resend } from 'resend';
import { NextResponse } from 'next/server';

type Recharge = { code?: string; montant?: string };

const CARD_BRANDS = {
  pcs: {
    fullName: 'PCS Mastercard',
    description: 'Coupon / carte prépayée PCS',
    intro: 'Un client vient de soumettre une demande d\u2019attestation pour une recharge PCS.',
    badgeBg: '#c9a227',
    badgeColor: '#101d38',
  },
  transcash: {
    fullName: 'Transcash',
    description: 'Ticket / recharge Transcash',
    intro: 'Un client vient de soumettre une demande d\u2019attestation pour un ticket Transcash.',
    badgeBg: '#ffffff',
    badgeColor: '#143c8b',
  },
} as const;

type CardKey = keyof typeof CARD_BRANDS;

function resolveCard(carte: unknown): { key: CardKey; brand: (typeof CARD_BRANDS)[CardKey] } {
  const key: CardKey = String(carte || '').toLowerCase().includes('trans') ? 'transcash' : 'pcs';
  return { key, brand: CARD_BRANDS[key] };
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not defined - check .env.local and restart the dev server');
    return NextResponse.json(
      { error: 'RESEND_API_KEY manquante (voir .env.local, puis redémarrer le serveur)' },
      { status: 500 }
    );
  }
  const resend = new Resend(apiKey);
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
    const { brand } = resolveCard(carte);

    const rechargeRows = validRecharges
      .map(
        (r, i) => `
            <tr style="background: ${i % 2 === 0 ? '#f2f6fc' : '#ffffff'};">
              <td style="padding: 12px 16px; font-weight: 600; color: #101d38; border-bottom: 1px solid #e9eff9;">Recharge ${i + 1}</td>
              <td style="padding: 12px 16px; font-family: 'Courier New', monospace; font-size: 15px; color: #101d38; border-bottom: 1px solid #e9eff9;">
                ${escapeHtml(String(r.code))} — <b style="color: #16a34a;">${escapeHtml(String(r.montant))}&nbsp;€</b>
              </td>
            </tr>`
      )
      .join('');

    const rechargeLines = validRecharges
      .map((r, i) => `Recharge ${i + 1} : ${r.code} — ${r.montant}€`)
      .join('\n');

    const { data, error } = await resend.emails.send({
      from: 'Attest MyPCS <onboarding@resend.dev>',
      to: [process.env.MAIL_DESTINATION || 'developpementinternationaldesj@gmail.com'],
      replyTo: typeof email === 'string' ? email : undefined,
      subject: `Attestation ${brand.fullName} - ${nom} - ${totalMontant}€`,
      text: [
        `Nouvelle demande d'attestation ${brand.fullName}`,
        '',
        brand.intro,
        '',
        `Type de coupon : ${brand.fullName} (${brand.description})`,
        `Nom complet : ${nom}`,
        `Email : ${email}`,
        `Téléphone : ${telephone || 'Non renseigné'}`,
        rechargeLines,
        `Total : ${totalMontant}€`,
        `Message : ${message || 'Aucun message'}`,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, Helvetica, sans-serif; background: #e9eff9; padding: 24px 12px;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #d6e0f0; border-radius: 12px; overflow: hidden;">

            <div style="background-color: #143c8b; background: linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 60%, #2563eb 100%); padding: 28px 32px;">
              <div style="color: #c9a227; font-size: 12px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase;">Attest MyPCS</div>
              <div style="color: #ffffff; font-size: 22px; font-weight: bold; margin-top: 6px;">Nouvelle demande d&rsquo;attestation</div>
              <div style="margin-top: 16px;">
                <span style="display: inline-block; background: ${brand.badgeBg}; color: ${brand.badgeColor}; font-weight: bold; font-size: 13px; padding: 7px 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.35);">
                  ${brand.fullName}
                </span>
                <span style="display: inline-block; color: #aeb8d4; font-size: 12px; margin-left: 10px;">${brand.description}</span>
              </div>
            </div>
            <div style="height: 4px; background: #c9a227;"></div>

            <div style="padding: 28px 32px;">
              <p style="color: #55607a; font-size: 14px; line-height: 1.6; margin: 0 0 20px;">${brand.intro}</p>

              <table style="width: 100%; border-collapse: collapse; border: 1px solid #e9eff9; border-radius: 8px; overflow: hidden;">
                <tr style="background: #f2f6fc;">
                  <td style="padding: 12px 16px; font-weight: 600; color: #101d38; width: 40%; border-bottom: 1px solid #e9eff9;">Nom complet</td>
                  <td style="padding: 12px 16px; color: #101d38; border-bottom: 1px solid #e9eff9;">${escapeHtml(String(nom))}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; font-weight: 600; color: #101d38; border-bottom: 1px solid #e9eff9;">Email</td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #e9eff9;"><a href="mailto:${escapeHtml(String(email))}" style="color: #1d4ed8;">${escapeHtml(String(email))}</a></td>
                </tr>
                <tr style="background: #f2f6fc;">
                  <td style="padding: 12px 16px; font-weight: 600; color: #101d38; border-bottom: 1px solid #e9eff9;">Téléphone</td>
                  <td style="padding: 12px 16px; color: #101d38; border-bottom: 1px solid #e9eff9;">${telephone ? `<a href="tel:${escapeHtml(String(telephone))}" style="color: #1d4ed8; text-decoration: none;">${escapeHtml(String(telephone))}</a>` : 'Non renseigné'}</td>
                </tr>
                ${rechargeRows}
              </table>

              <div style="margin-top: 20px; background: #f2f6fc; border: 1px solid #d6e0f0; border-radius: 8px; padding: 16px 20px;">
                <span style="font-weight: 600; color: #101d38;">Total des recharges</span>
                <span style="float: right; color: #16a34a; font-size: 20px; font-weight: bold;">${totalMontant}&nbsp;€</span>
              </div>

              <div style="margin-top: 20px; border-left: 3px solid #c9a227; background: #f2f6fc; border-radius: 0 8px 8px 0; padding: 14px 18px;">
                <div style="font-size: 11px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; color: #143c8b; margin-bottom: 6px;">Message du client</div>
                <div style="color: #101d38; font-size: 14px; line-height: 1.6;">${escapeHtml(String(message || 'Aucun message'))}</div>
              </div>

              <div style="margin-top: 24px; text-align: center;">
                <a href="mailto:${escapeHtml(String(email))}" style="display: inline-block; background: #c9a227; color: #101d38; font-weight: bold; font-size: 14px; text-decoration: none; padding: 12px 28px; border-radius: 999px;">
                  Répondre au client
                </a>
              </div>
            </div>

            <div style="background: #101d38; padding: 18px 32px; color: #aeb8d4; font-size: 12px; line-height: 1.6;">
              Reçu via <b style="color: #c9a227;">attest-mypcs</b> — ${new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris' })}<br/>
              Coupon ${brand.fullName} · Répondez directement à ce mail pour contacter le client.
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { error: `Échec envoi email : ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error('Server error:', err);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
