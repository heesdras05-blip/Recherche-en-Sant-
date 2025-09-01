const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface ProjectNotification {
  title: string;
  description: string;
  documents: string[];
  userEmail: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { title, description, documents, userEmail }: ProjectNotification = await req.json();

    // Template d'email pour le secrétariat
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Nouvelle soumission de projet</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #3B82F6;">Nouvelle soumission de projet</h1>
            <p><strong>De :</strong> ${userEmail}</p>
            <p><strong>Date :</strong> ${new Date().toLocaleDateString('fr-FR')}</p>
            
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
            
            <h2 style="color: #374151;">Titre du projet</h2>
            <p style="background: #f9fafb; padding: 15px; border-radius: 8px; margin: 10px 0;">
              ${title}
            </p>
            
            <h2 style="color: #374151;">Description</h2>
            <div style="background: #f9fafb; padding: 15px; border-radius: 8px; margin: 10px 0; white-space: pre-wrap;">
              ${description}
            </div>
            
            ${documents.length > 0 ? `
              <h2 style="color: #374151;">Documents mentionnés</h2>
              <ul style="background: #f9fafb; padding: 15px; border-radius: 8px; margin: 10px 0;">
                ${documents.map(doc => `<li style="margin: 5px 0;">${doc}</li>`).join('')}
              </ul>
            ` : ''}
            
            <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
            <p style="font-size: 14px; color: #666;">
              Cette notification a été générée automatiquement par la plateforme d'inscription.
            </p>
          </div>
        </body>
      </html>
    `;

    // Ici, vous devriez intégrer votre service d'email pour envoyer au secrétariat
    // Pour la démonstration, on simule l'envoi
    console.log('Notification envoyée au secrétariat pour le projet:', title);
    console.log('Email utilisateur:', userEmail);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Notification envoyée au secrétariat' 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error) {
    console.error('Erreur lors de l\'envoi de la notification:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: 'Erreur lors de l\'envoi de la notification' 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});