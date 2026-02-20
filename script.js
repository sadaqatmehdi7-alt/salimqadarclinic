// ===== CONFIG =====
const WHATSAPP_NUMBER = "93789680703"; // خپل WhatsApp نمبر دلته ولیکه

// ===== ORDER FUNCTION =====
function order(itemName) {
  const message = `
Hello 👋
I want to order:
🍽 Item: ${itemName}

Please contact me.
`;

  const encodedMessage = encodeURIComponent(message.trim());

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  window.open(whatsappURL, "_blank");
}