// Rule-based assistant. It answers only from the site's own data (src/data/holders.js),
// so it runs fully in the browser with no API key and no server.
import { CUSTOM, HOLDERS, MATERIALS, PHONE_SIZES, formatINR, formatMinutes, stockStatus } from '../data/holders.js';

const HOLDER_KEYWORDS = {
  origami: ['origami', 'pocket', 'fold', 'travel stand'],
  aero: ['aero', 'voronoi', 'desk dock'],
  ratchet: ['ratchet', 'tilt', 'gear'],
  acoustic: ['acoustic', 'horn', 'sound dock'],
  stealth: ['stealth', 'wall', 'bedside', 'nightstand'],
  clamp: ['clamp', 'vent', 'bike', 'airplane'],
  display: ['display', 'rear display', 'clock', 'timer'],
  speaker: ['speaker', 'smart speaker'],
};

const CONTACT = {
  email: 'daakdrones08@gmail.com',
  instagram: 'fly with daak',
};

const has = (text, words) => words.some((w) => text.includes(w));

function findHolder(text) {
  for (const [id, words] of Object.entries(HOLDER_KEYWORDS)) {
    if (has(text, words)) return HOLDERS.find((h) => h.id === id);
  }
  return null;
}

function holderSummary(h) {
  const s = stockStatus(h);
  return `${h.name}: ${formatINR(h.price)}, ${s.label.toLowerCase()}. Prints in ${formatMinutes(h.printMin)} using ${h.filamentG} g of filament.`;
}

function holderDetail(h, text) {
  if (has(text, ['stock', 'available', 'sold', 'left', 'restock'])) {
    const s = stockStatus(h);
    return s.tone === 'out'
      ? `${h.short} is sold out right now. Save it to your wishlist and tick "Notify when back" to hear about restocks.`
      : `${h.short} is ${s.label.toLowerCase()}. You can add it to your bag from the collection or the spec panel.`;
  }
  if (has(text, ['price', 'cost', 'how much', '₹', 'rupee'])) {
    return `${h.name} costs ${formatINR(h.price)}.`;
  }
  if (has(text, ['time', 'long', 'print'])) {
    return `${h.short} takes about ${formatMinutes(h.printMin)} to print at 0.16 mm layers.`;
  }
  if (has(text, ['weight', 'filament', 'gram', 'grams'])) {
    return `${h.short} uses ${h.filamentG} g of filament.`;
  }
  if (has(text, ['infill'])) {
    return `${h.short} is printed at ${h.infill}% infill.`;
  }
  if (has(text, ['material', 'pla', 'petg', 'carbon', 'cf'])) {
    return `${h.short} can be printed in ${h.materials.join(' or ')}. The recommended material is ${h.defaultMaterial}: ${MATERIALS[h.defaultMaterial].blurb}`;
  }
  if (has(text, ['use', 'for', 'scenario', 'good'])) {
    return `${h.short} works well for: ${h.useCases.join(', ')}.`;
  }
  return `${holderSummary(h)} ${h.tagline}`;
}

function recommend(text) {
  const pick = [];
  if (has(text, ['desk', 'coding', 'work', 'office'])) pick.push('aero');
  if (has(text, ['car', 'vent', 'bike', 'travel', 'flight', 'plane'])) pick.push('clamp', 'origami');
  if (has(text, ['call', 'video', 'game', 'gaming', 'movie', 'recipe', 'cook'])) pick.push('ratchet');
  if (has(text, ['music', 'sound', 'audio', 'horn'])) pick.push('acoustic');
  if (has(text, ['bed', 'night', 'wall', 'alarm'])) pick.push('stealth');
  if (has(text, ['timer', 'clock', 'display', 'screen'])) pick.push('display');
  if (has(text, ['voice', 'assistant', 'speaker'])) pick.push('speaker');
  if (pick.length === 0) return null;
  const list = [...new Set(pick)].map((id) => HOLDERS.find((h) => h.id === id)).filter(Boolean);
  return `For that, I'd look at ${list.map((h) => `${h.short} (${formatINR(h.price)}, ${stockStatus(h).label.toLowerCase()})`).join('; ')}.`;
}

export function greetingFor(name) {
  return name
    ? `Hi ${name}, good to see you. Ask me about prices, stock, print specs, custom designs, shipping or how to contact the lab.`
    : `Hi, I'm the LAYERGRIP assistant. What's your name?`;
}

export const QUICK_REPLIES = ['Show prices', 'What is in stock?', 'Design my own', 'Shipping time', 'Contact the lab'];

// Returns { text, chips? } for a visitor's message.
export function answer(raw, { name, cartCount = 0, wishCount = 0 } = {}) {
  const text = raw.toLowerCase().trim();
  const hi = name ? `${name}, ` : '';

  if (has(text, ['my name', 'who am i', 'what is my name', "what's my name"])) {
    return { text: name ? `Your name is ${name}.` : "I don't know your name yet. Tell me and I'll remember it for this visit." };
  }
  if (/^(hi|hello|hey|good (morning|evening|afternoon))\b/.test(text)) {
    return { text: `${hi}hello! Ask me about prices, stock, specs, custom designs or shipping.`, chips: QUICK_REPLIES };
  }
  if (has(text, ['thank'])) return { text: `You're welcome${name ? `, ${name}` : ''}. Anything else?` };

  const holder = findHolder(text);
  if (holder) return { text: `${hi}${holderDetail(holder, text)}` };

  if (has(text, ['cheap', 'lowest', 'least expensive', 'budget'])) {
    const cheapest = [...HOLDERS].filter((h) => h.stock > 0).sort((a, b) => a.price - b.price)[0];
    return { text: cheapest ? `${hi}the lowest-priced holder in stock is ${cheapest.name} at ${formatINR(cheapest.price)}.` : 'Everything is sold out right now.' };
  }
  if (has(text, ['in stock', 'available', 'stock'])) {
    const inStock = HOLDERS.filter((h) => h.stock > 0);
    const out = HOLDERS.filter((h) => h.stock <= 0);
    return {
      text: `${hi}in stock: ${inStock.map((h) => `${h.short} (${h.stock})`).join(', ')}. Sold out: ${out.map((h) => h.short).join(', ') || 'none'}.`,
    };
  }
  if (has(text, ['price', 'cost', 'how much', 'list', 'catalogue', 'catalog', 'collection', 'products', 'models'])) {
    return { text: `${hi}here is the collection:\n${HOLDERS.map((h) => `• ${h.short}: ${formatINR(h.price)} (${stockStatus(h).label.toLowerCase()})`).join('\n')}` };
  }
  const rec = recommend(text);
  if (rec) return { text: `${hi}${rec}` };

  if (has(text, ['custom', 'design', 'colour', 'color', 'width', 'engrav', 'make my own', 'my own'])) {
    return {
      text: `${hi}the studio makes custom holders to order. Pick any colour, a phone width from ${CUSTOM.widthMin} to ${CUSTOM.widthMax} mm, a material, an angle and optional add-ons: rear display ${formatINR(CUSTOM.addons.display)}, smart speaker ring ${formatINR(CUSTOM.addons.speaker)}, engraving ${formatINR(CUSTOM.engraving)}. The base price is ${formatINR(CUSTOM.base)}, and it's made in ${CUSTOM.leadTime}. Open the Studio section to try it live.`,
    };
  }
  if (has(text, ['size', 'phone size', 'fit', 'which phone'])) {
    return { text: `${hi}the holders fit ${PHONE_SIZES.map((s) => s.label).join(', ')}. For a custom fit, use the width slider in the studio.` };
  }
  if (has(text, ['ship', 'deliver', 'lead time', 'how long', 'when will'])) {
    return { text: `${hi}made-to-order designs take ${CUSTOM.leadTime}. Catalogue items in stock ship after the reservation is confirmed by email. Shipping cost is confirmed in that email.` };
  }
  if (has(text, ['contact', 'email', 'mail', 'instagram', 'reach', 'talk', 'support'])) {
    return { text: `${hi}email ${CONTACT.email} or find us on Instagram: ${CONTACT.instagram}. The contact section at the bottom of the page has copy buttons.` };
  }
  if (has(text, ['demo', 'sample'])) {
    return { text: `${hi}the "Request Demo Sample" button opens a ticket builder. Choose a model, colour and phone size, and you get a ticket ID with print time and filament estimates.` };
  }
  if (has(text, ['pay', 'payment', 'checkout', 'buy', 'order', 'reserve', 'reservation'])) {
    return { text: `${hi}there is no payment on this site. Add items to your bag, then press "Send reservation request". It opens an email to the lab with your order summary, and payment is arranged by email.${cartCount ? ` You have ${cartCount} item(s) in your bag.` : ''}` };
  }
  if (has(text, ['bag', 'cart', 'basket'])) {
    return { text: `${hi}your bag is the Bag button at the top right. ${cartCount ? `It has ${cartCount} item(s).` : 'It is empty right now.'}` };
  }
  if (has(text, ['wish', 'save', 'favourite', 'favorite'])) {
    return { text: `${hi}tap the ♡ on any holder to save it to your wishlist. ${wishCount ? `You have ${wishCount} saved.` : ''} Sold-out items can notify you when restocked.`.trim() };
  }
  if (has(text, ['sound', 'music', 'mute'])) {
    return { text: `${hi}use "Sound on/off" in the bottom-left dock to toggle the music.` };
  }
  if (has(text, ['theme', 'look', 'style', 'skin'])) {
    return { text: `${hi}use the Look button in the bottom-left dock to switch between Blueprint, Neon Lab and Ember Shop.` };
  }
  if (has(text, ['material', 'pla', 'petg', 'cf-pla', 'carbon fiber', 'carbon-fiber'])) {
    return { text: `${hi}${Object.values(MATERIALS).map((m) => `${m.id}: ${m.blurb}`).join(' ')}` };
  }
  if (has(text, ['help', 'what can you', 'options', 'commands'])) {
    return { text: `${hi}I can answer about prices, stock, print specs for each model, custom designs, shipping, the wishlist and bag, and contact details. Try "Is the Ratchet in stock?" or "Which holder is good for travel?"`, chips: QUICK_REPLIES };
  }

  return {
    text: `${hi}I'm not sure about that one. I can help with prices, stock, specs, custom designs, shipping and contact details. Try "Show prices" or "Contact the lab".`,
    chips: QUICK_REPLIES,
  };
}

// Pulls a name out of messages like "my name is Asha", "call me Ravi", or a bare first word at the name prompt.
export function extractName(raw, { atPrompt = false } = {}) {
  const m = raw.match(/(?:my name is|call me|i am|i'm|im)\s+([A-Za-z][A-Za-z .'-]{0,22})/i);
  if (m) return m[1].trim().split(/\s+/).slice(0, 2).join(' ');
  if (atPrompt) {
    const cleaned = raw.trim().replace(/[.!?]+$/, '');
    if (!cleaned) return null;
    if (cleaned.length <= 24 && /^[A-Za-z][A-Za-z .'-]*$/.test(cleaned)) {
      return cleaned.split(/\s+/).slice(0, 2).join(' ');
    }
  }
  return null;
}
