export async function onRequestPost(context) {
  const { request, env } = context;
  
  try {
    const formData = await request.formData();
    const name = formData.get('name')?.toString().trim() || '';
    const email = formData.get('email')?.toString().trim() || '';
    const firma = formData.get('firma')?.toString().trim() || '';
    const adresse = formData.get('adresse')?.toString().trim() || '';
    const turnstile = formData.get('cf-turnstile-response')?.toString() || '';
    
    // Validation
    if (!name || !email || !adresse || !email.includes('@')) {
      return new Response(JSON.stringify({ error: 'Pflichtfelder fehlen' }), { 
        status: 400, 
        headers: { 'Content-Type': 'application/json' } 
      });
    }
    
    // Verify Turnstile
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
      console.error('Turnstile failed:', JSON.stringify(turnstileData));
      return new Response(JSON.stringify({ 
        error: 'Spam-Schutz fehlgeschlagen',
        details: turnstileData['error-codes'] || []
      }), { 
        status: 403, 
        headers: { 'Content-Type': 'application/json' } 
      });
    }
    
    // Send email via MailChannels
    const emailBody = `
Neue Standortanalyse-Anfrage

Adresse: ${adresse}
Name: ${name}
E-Mail: ${email}
Firma: ${firma || '–'}

---
Diese Anfrage wurde über standort.guardxpert.de gestellt.
Wir bemühen uns, zeitnah mit einer Einschätzung zu antworten.
    `.trim();
    
    const mailRes = await fetch('https://api.mailchannels.net/tx/v1/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        personalizations: [{
          to: [{ email: 'info@guardxpert.de', name: 'GuardXpert' }],
          cc: [{ email: email, name: name }]
        }],
        from: { email: 'noreply@guardxpert.de', name: 'Standortrisiken' },
        subject: `Standortanalyse-Anfrage: ${adresse}`,
        content: [{ type: 'text/plain', value: emailBody }]
      })
    });
    
    if (!mailRes.ok) {
      const mailErr = await mailRes.text();
      console.error('MailChannels error:', mailErr);
      return new Response(JSON.stringify({ 
        error: 'E-Mail konnte nicht gesendet werden',
        details: mailErr.slice(0, 200)
      }), { 
        status: 500, 
        headers: { 'Content-Type': 'application/json' } 
      });
    }
    
    return new Response(JSON.stringify({ success: true }), { 
      headers: { 'Content-Type': 'application/json' } 
    });
    
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Interner Fehler' }), { 
      status: 500, 
      headers: { 'Content-Type': 'application/json' } 
    });
  }
}
