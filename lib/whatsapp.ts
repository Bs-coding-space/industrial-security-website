// WhatsApp Integration Utility
// Handles sending messages via WhatsApp API

interface WhatsAppMessageOptions {
  phone: string;
  message: string;
  template?: string;
}

/**
 * Sends a message via WhatsApp
 * Currently uses WhatsApp Web link (no API key required for this method)
 * For production, replace with official WhatsApp Business API
 */
export async function sendWhatsAppMessage(options: WhatsAppMessageOptions): Promise<void> {
  const { phone, message } = options;

  // Method 1: WhatsApp Web Link (No authentication required)
  // This opens the WhatsApp chat with a prefilled message
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
}

/**
 * Sends a WhatsApp message via official WhatsApp Business API
 * Requires: NEXT_PUBLIC_WHATSAPP_PHONE_ID and WHATSAPP_API_TOKEN env vars
 * This is a placeholder for production implementation
 */
export async function sendWhatsAppMessageViaAPI(
  options: WhatsAppMessageOptions
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    const phoneId = process.env.NEXT_PUBLIC_WHATSAPP_PHONE_ID;
    const apiToken = process.env.WHATSAPP_API_TOKEN;

    if (!phoneId || !apiToken) {
      console.error('[WhatsApp] Missing credentials: NEXT_PUBLIC_WHATSAPP_PHONE_ID or WHATSAPP_API_TOKEN');
      return { success: false, error: 'WhatsApp API credentials not configured' };
    }

    const response = await fetch(`https://graph.instagram.com/v18.0/${phoneId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: options.phone,
        type: 'text',
        text: {
          preview_url: false,
          body: options.message,
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('[WhatsApp] API Error:', errorData);
      return { success: false, error: errorData.error?.message || 'Failed to send message' };
    }

    const data = await response.json();
    return { success: true, messageId: data.messages[0].id };
  } catch (error) {
    console.error('[WhatsApp] Error:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

/**
 * Creates a pre-formatted message for different purposes
 */
export function createMessageTemplate(type: 'general' | 'service' | 'training'): string {
  const templates = {
    general: '¡Hola! Me gustaría obtener más información sobre los servicios de EDM Industrial Security.',
    service: '¡Hola! Me gustaría conocer más detalles sobre los servicios especializados de EDM Industrial Security.',
    training: '¡Hola! Estoy interesado en los programas de capacitación certificada de EDM Industrial Security.',
  };

  return templates[type];
}

/**
 * Handles contact form submission via WhatsApp
 */
export async function submitContactViaWhatsApp(formData: {
  company: string;
  email: string;
  message: string;
  phone: string;
}): Promise<void> {
  const fullMessage = `
*Solicitud de Información - EDM Industrial Security*

*Empresa:* ${formData.company}
*Email:* ${formData.email}
*Teléfono:* ${formData.phone}

*Mensaje:*
${formData.message}

Por favor, contáctanos a la brevedad.
  `.trim();

  await sendWhatsAppMessage({
    phone: process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '+1555123456',
    message: fullMessage,
  });
}
