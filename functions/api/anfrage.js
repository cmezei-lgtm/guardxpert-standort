const TO = 'info@guardxpert.de';
const PRIVACY = 'https://guardxpert.de/datenschutzerklaerung-2/';
const IMPRINT = 'https://guardxpert.de/impressum/';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

// Single-line text only, no control characters
const clean = (v) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim() : '');

export async function onRequestPost({ request, env }) {
  try {
    let formData;
    try { formData = await request.formData(); } catch { return json({ error: 'Ungültige Anfrage' }, 400); }

    const name = clean(formData.get('name'));
    const email = clean(formData.get('email'));
    const firma = clean(formData.get('firma'));
    const adresse = clean(formData.get('adresse'));
    const turnstile = clean(formData.get('cf-turnstile-response'));

    if (!name || !email || !adresse) return json({ error: 'Bitte alle Pflichtfelder ausfüllen.' }, 400);
    if (name.length > 100 || firma.length > 120 || adresse.length > 200 || email.length > 254) {
      return json({ error: 'Eine Eingabe ist zu lang.' }, 400);
    }
    if (!/^[^\s@<>,;:"()\[\]\\]+@[^\s@<>,;:"()\[\]\\]+\.[^\s@<>,;:"()\[\]\\.]{2,}$/.test(email)) {
      return json({ error: 'Bitte eine gültige E-Mail-Adresse angeben.' }, 400);
    }

    const turnstileRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: env.TURNSTILE_SECRET,
        response: turnstile,
        remoteip: request.headers.get('CF-Connecting-IP')
      })
    });
    const turnstileData = await turnstileRes.json();
    if (!turnstileData.success) {
      console.error('Turnstile failed:', JSON.stringify(turnstileData['error-codes'] || []));
      return json({ error: 'Spam-Schutz fehlgeschlagen. Bitte erneut versuchen.' }, 403);
    }

    const details = [
      `Standort: ${adresse}`,
      `Name: ${name}`,
      `E-Mail: ${email}`,
      `Firma: ${firma || '–'}`
    ];

    const confirmation = [
      `Guten Tag ${name},`,
      '',
      'vielen Dank für Ihre Anfrage über standort.guardxpert.de. Wir bemühen uns, zeitnah mit einer Einschätzung zu Ihrem Standort auf Sie zurückzukommen.',
      '',
      'Ihre Angaben:',
      ...details,
      '',
      'Freundliche Grüße',
      'GuardXpert',
      '',
      '---',
      'Hinweis zur Datenverarbeitung:',
      'Wir verarbeiten die oben genannten Angaben, um Ihre Anfrage zu bearbeiten und zu beantworten. Für den Versand dieser E-Mail nutzen wir den Dienstleister Resend. Ihre Angaben werden gelöscht, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen. Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer Daten sowie auf Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren.',
      `Weitere Informationen: ${PRIVACY}`,
      `Kontakt für Datenschutzfragen: ${TO}`,
      `Impressum: ${IMPRINT}`,
      '',
      'Falls Sie diese Anfrage nicht gestellt haben, können Sie diese E-Mail ignorieren oder uns kurz Bescheid geben.'
    ].join('\n');

    const from = env.MAIL_FROM || 'GuardXpert Standortrisiken <noreply@guardxpert.de>';
    const send = async (msg) => {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, ...msg })
      });
      if (!res.ok) console.error('Resend error:', res.status, await res.text());
      return res.ok;
    };

    const delivered = await send({
      to: [TO],
      reply_to: email,
      subject: `Standortanalyse-Anfrage: ${adresse}`,
      text: ['Neue Standortanalyse-Anfrage über standort.guardxpert.de', '', ...details, '', 'Mit „Antworten“ geht die Antwort direkt an den Absender.'].join('\n')
    });
    if (!delivered) {
      return json({ error: `Die Anfrage konnte nicht gesendet werden. Bitte später erneut versuchen oder an ${TO} schreiben.` }, 502);
    }

    let confirmed = false;
    try {
      confirmed = await send({
        to: [email],
        reply_to: TO,
        subject: 'Ihre Anfrage zur Standortanalyse bei GuardXpert',
        text: confirmation
      });
    } catch (err) { console.error(err); }

    return json({ success: true, confirmed });
  } catch (err) {
    console.error(err);
    return json({ error: 'Interner Fehler. Bitte später erneut versuchen.' }, 500);
  }
}
