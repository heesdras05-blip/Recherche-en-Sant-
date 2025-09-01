import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface EmailRequest {
  email: string;
  firstName: string;
  lastName: string;
  activationToken: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { email, firstName, lastName, activationToken }: EmailRequest = await req.json();

    // URL d'activation (à adapter selon votre domaine)
    const activationUrl = `${req.headers.get('origin')}/activate?token=${activationToken}`;

    // Template d'email d'activation
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Activation de votre compte</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #3B82F6;">Bienvenue ${firstName} ${lastName} !</h1>
            <p>Merci de vous être inscrit sur notre plateforme de recherche.</p>
            <p>Pour activer votre compte, veuillez cliquer sur le lien ci-dessous :</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${activationUrl}" 
                 style="background-color: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; display: inline-block;">
                Activer mon compte
              </a>
            </div>
            <p>Si le bouton ne fonctionne pas, copiez et collez ce lien dans votre navigateur :</p>
            <p style="word-break: break-all; color: #666;">${activationUrl}</p>
            <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
            <p style="font-size: 14px; color: #666;">
              Si vous n'avez pas créé de compte, vous pouvez ignorer cet email.
            </p>
          </div>
        </body>
      </html>
    `;

    // Ici, vous devriez intégrer votre service d'email (SendGrid, Resend, etc.)
    // Pour la démonstration, on simule l'envoi
    console.log('Email d\'activation envoyé à:', email);
    console.log('URL d\'activation:', activationUrl);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Email d\'activation envoyé avec succès',
        activationUrl // Pour les tests en développement
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: 'Erreur lors de l\'envoi de l\'email d\'activation' 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});