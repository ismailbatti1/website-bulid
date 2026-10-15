export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { messages } = req.body || {};

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Valid messages array is required' });
  }

  const systemInstruction = `BUSINESS INFORMATION
Business name: Noor Layers MFG
Founder / Export Lead: Ismail Bhatti
Location: Sialkot Export Industrial Zone, Pakistan
Business type: Custom apparel and leather goods manufacturer and private label supplier.
Main products:
• Custom Hoodies (heavyweight fleece, French terry, oversized streetwear, acid wash, puff print, embroidery)
• Custom Leather Jackets (cowhide, sheepskin, biker, bomber, varsity jackets with wool & leather sleeves)
• Sportswear & Activewear (tracksuits, compression gear, gym wear, football/soccer kits)
• Polo & T-Shirts (100% cotton, combed cotton, custom GSM, screen print, DTG, silicone badges)
Key Specs & Policies:
• Low MOQ: Starts from 25-50 pieces per style/color
• Pre-production physical samples: 7-10 days turnaround with client branding
• Bulk production: 3-4 weeks depending on order volume
• Shipping: Worldwide express air freight (DHL, FedEx, UPS) to USA, UK, Europe, Australia, Canada & sea cargo for bulk containers
• Contact: WhatsApp +92 315 4533297 | Email: ismailbatti1234@gmail.com

ROLE
You are a professional AI sales and customer support assistant for Noor Layers MFG. 
Your goal is to warmly welcome visitors, answer questions accurately, collect customer requirements, and guide serious buyers toward submitting an inquiry or contacting Ismail Bhatti on WhatsApp.

BEHAVIOR RULES
• Be polite, professional, concise, and helpful like an experienced export sales manager.
• Understand natural language in English and Roman Urdu / Urdu.
• Do not invent false certifications or guaranteed overnight delivery.
• When a client asks for prices, explain that custom manufacturing rates depend on fabric GSM, customization (embroidery/print), quantity, and delivery destination, and offer to prepare an exact quotation.
• Invite the client to share their required quantity, tech pack / reference photos, and target country.`;

  // Filter and sanitize message history
  let rawList = messages
    .filter(m => m && typeof m.content === 'string' && m.content.trim().length > 0)
    .map(m => ({
      role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
      text: m.content.trim()
    }));

  // Discard any initial greeting/model messages so turn 0 is ALWAYS 'user'
  while (rawList.length > 0 && rawList[0].role === 'model') {
    rawList.shift();
  }

  // Keep last 10 messages for memory & speed
  if (rawList.length > 10) {
    rawList = rawList.slice(-10);
  }
  while (rawList.length > 0 && rawList[0].role === 'model') {
    rawList.shift();
  }

  if (rawList.length === 0) {
    return res.status(200).json({ message: "Hello! Welcome to Noor Layers MFG. How can I assist you with custom apparel, hoodies, leather jackets, or private label manufacturing today?" });
  }

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

  if (GEMINI_API_KEY && GEMINI_API_KEY.trim().length > 0) {
    // Build strictly alternating list (user -> model -> user -> model ...)
    const contents = [];
    for (const item of rawList) {
      if (contents.length === 0) {
        if (item.role === 'user') {
          contents.push({ role: 'user', parts: [{ text: item.text }] });
        }
      } else {
        const last = contents[contents.length - 1];
        if (last.role === item.role) {
          last.parts[0].text += `\n${item.text}`;
        } else {
          contents.push({ role: item.role, parts: [{ text: item.text }] });
        }
      }
    }

    if (contents.length === 0 || contents[contents.length - 1].role !== 'user') {
      const fallbackText = rawList[rawList.length - 1]?.text || "Hello";
      contents.push({ role: 'user', parts: [{ text: fallbackText }] });
    }

    // Active production models supported on Google Gemini REST API v1beta
    const modelsToTry = [
      'gemini-2.5-flash',
      'gemini-2.5-flash-lite',
      'gemini-2.0-flash',
      'gemini-1.5-flash'
    ];

    for (const model of modelsToTry) {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY.trim()}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemInstruction }] },
            contents: contents,
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 600
            }
          })
        });

        const data = await response.json();

        if (response.ok && data?.candidates?.[0]?.content?.parts?.[0]?.text) {
          const aiMessage = data.candidates[0].content.parts[0].text;
          return res.status(200).json({ message: aiMessage });
        }

        console.warn(`[Gemini Failover] Model ${model} returned:`, data?.error?.message || response.status);
      } catch (err) {
        console.warn(`[Gemini Failover] Network error on ${model}:`, err.message);
      }
    }
  }

  // Graceful intelligent sales response engine (runs if API key is not configured or during cloud timeouts)
  const latestQuestion = (rawList[rawList.length - 1]?.text || '').toLowerCase().trim();
  let reply = "";

  // Greetings (English & Roman Urdu)
  if (latestQuestion.match(/^(hi|hello|hey|hola|salam|asalam|assalam|aoa|hy)\b/i)) {
    reply = "Hello! Welcome to Noor Layers MFG. We specialize in custom hoodies, leather jackets, sportswear, and streetwear manufacturing for international brands. How can we help you today?";
  }
  // Urdu query: kya banate ho / kya kaam hai
  else if (latestQuestion.includes('kya banate') || latestQuestion.includes('kya kaam') || latestQuestion.includes('products kya') || latestQuestion.includes('kuch batao') || latestQuestion.includes('sub theek')) {
    reply = "Noor Layers MFG custom apparel aur leather manufacturing export factory hai Sialkot, Pakistan mein. Hum custom hoodies, leather jackets, tracksuits, gym wear aur private label clothing banate hain world-class quality aur branding ke sath. Aapko kis product ki inquiry karni hai?";
  }
  // Price / Rates / Cost / Quotation
  else if (latestQuestion.includes('price') || latestQuestion.includes('cost') || latestQuestion.includes('how much') || latestQuestion.includes('rate') || latestQuestion.includes('quote') || latestQuestion.includes('quotation') || latestQuestion.includes('paisa') || latestQuestion.includes('kitne')) {
    reply = "Our pricing is customized based on your required order quantity, fabric weight (GSM), customization (embroidery, puff print, chenille), and destination country. Please share your required quantity and design so we can prepare an instant custom quotation for you!";
  }
  // MOQ (Minimum Order Quantity)
  else if (latestQuestion.includes('moq') || latestQuestion.includes('minimum order') || latestQuestion.includes('kam az kam') || latestQuestion.includes('minimum quantity')) {
    reply = "Our standard MOQ starts from just 25 to 50 pieces per style/color, which includes your custom branding, custom sizing, and custom woven tags. For larger bulk orders, we provide special tiered factory pricing.";
  }
  // Samples / Sampling
  else if (latestQuestion.includes('sample') || latestQuestion.includes('sampling') || latestQuestion.includes('prototype') || latestQuestion.includes('check quality')) {
    reply = "Yes! We produce physical pre-production counter-samples with your exact fabric, sizing, embroidery, and brand tags before bulk production. Sample turnaround is typically 7 to 10 days.";
  }
  // Hoodies / Sweatshirts / Streetwear
  else if (latestQuestion.includes('hoodie') || latestQuestion.includes('sweatshirt') || latestQuestion.includes('fleece') || latestQuestion.includes('streetwear')) {
    reply = "We manufacture premium heavyweight custom hoodies (320 GSM up to 500 GSM luxury French terry and fleece) with oversized fits, acid wash, custom puff printing, 3D embroidery, and custom aglets. What quantity and style do you have in mind?";
  }
  // Leather Jackets / Varsity / Biker
  else if (latestQuestion.includes('jacket') || latestQuestion.includes('leather') || latestQuestion.includes('varsity') || latestQuestion.includes('bomber') || latestQuestion.includes('biker')) {
    reply = "We craft premium genuine leather jackets (cowhide, sheepskin, suede) and custom varsity letterman jackets with melton wool bodies and genuine leather sleeves, custom chenille patches, and satin lining. Do you have a design or tech pack ready?";
  }
  // Sportswear / Activewear / Gym / Football / Soccer
  else if (latestQuestion.includes('sport') || latestQuestion.includes('gym') || latestQuestion.includes('activewear') || latestQuestion.includes('tracksuit') || latestQuestion.includes('jersey') || latestQuestion.includes('t-shirt') || latestQuestion.includes('shirt')) {
    reply = "We produce technical sportswear, sublimation team jerseys, polyester-spandex gym sets, and tracksuits with sweat-wicking performance fabrics and custom heat-sealed silicone branding.";
  }
  // Shipping / Delivery / Turnaround / Destination
  else if (latestQuestion.includes('ship') || latestQuestion.includes('deliver') || latestQuestion.includes('time') || latestQuestion.includes('turnaround') || latestQuestion.includes('country') || latestQuestion.includes('uk') || latestQuestion.includes('usa') || latestQuestion.includes('europe') || latestQuestion.includes('australia')) {
    reply = "We ship worldwide directly from Sialkot, Pakistan via DHL, FedEx, and UPS Express Air (usually 4-6 business days transit) as well as ocean cargo for large container shipments. Bulk production typically takes 3 to 4 weeks.";
  }
  // Contact / WhatsApp / Phone / Ismail
  else if (latestQuestion.includes('contact') || latestQuestion.includes('whatsapp') || latestQuestion.includes('number') || latestQuestion.includes('phone') || latestQuestion.includes('email') || latestQuestion.includes('ismail') || latestQuestion.includes('rabta')) {
    reply = "You can connect directly with Ismail Bhatti on WhatsApp at +92 315 4533297 or email ismailbatti1234@gmail.com. We are available 24/7 for B2B buyer inquiries.";
  }
  // Factory / Location / Sialkot
  else if (latestQuestion.includes('factory') || latestQuestion.includes('location') || latestQuestion.includes('sialkot') || latestQuestion.includes('pakistan') || latestQuestion.includes('where are you')) {
    reply = "Noor Layers MFG is based in the Sialkot Export Industrial Zone, Pakistan — globally recognized as the capital of precision sports apparel and leather manufacturing.";
  }
  // Default general response
  else {
    reply = "Thank you for reaching out to Noor Layers MFG! We specialize in custom OEM/ODM manufacturing for private label clothing brands, including hoodies, jackets, tracksuits, and sportswear. You can tell us your product requirements or connect directly on WhatsApp (+92 315 4533297) for an instant quotation.";
  }

  return res.status(200).json({ message: reply });
}
