// Lightweight AI Fashion Stylist Assistant for RK Boutique
// Offers interactive chips and quick simulated responses for the client closing demo.

export function setupChatbot() {
  const chatbotToggle = document.getElementById('chatbot-toggle');
  const chatbotContainer = document.getElementById('chatbot-container');
  const chatbotClose = document.getElementById('chatbot-close');
  const chatbotMessages = document.getElementById('chatbot-messages');
  const chatbotForm = document.getElementById('chatbot-form');
  const chatbotInput = document.getElementById('chatbot-input');
  const chipContainer = document.getElementById('chatbot-chips');

  if (!chatbotToggle || !chatbotContainer || !chatbotClose) return;

  // Toggle chatbot visibility
  chatbotToggle.addEventListener('click', () => {
    chatbotContainer.classList.toggle('active');
    // If opening, show welcome message and chips
    if (chatbotContainer.classList.contains('active')) {
      if (chatbotMessages.children.length <= 1) {
        showBotMessage("Hello! I am your RK Boutique Personal Stylist. ✨ How can I help you discover the perfect outfit today?");
        renderChips();
      }
    }
  });

  chatbotClose.addEventListener('click', () => {
    chatbotContainer.classList.remove('active');
  });

  // Handle Form Submission
  chatbotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = chatbotInput.value.trim();
    if (!query) return;

    // Add User Message
    showUserMessage(query);
    chatbotInput.value = '';

    // Generate Response after small delay
    setTimeout(() => {
      handleUserQuery(query);
    }, 600);
  });

  const chips = [
    { text: '✨ Find a Sharara Set', value: 'sharara' },
    { text: '🌸 Suggest Wedding Wear', value: 'wedding' },
    { text: '📏 Help with Sizes', value: 'sizes' },
    { text: '📍 Visit Store', value: 'visit' }
  ];

  function renderChips() {
    if (!chipContainer) return;
    chipContainer.innerHTML = '';
    chips.forEach(chip => {
      const btn = document.createElement('button');
      btn.className = 'chatbot-chip-btn';
      btn.textContent = chip.text;
      btn.addEventListener('click', () => {
        showUserMessage(chip.text);
        setTimeout(() => {
          handleUserQuery(chip.value);
        }, 500);
      });
      chipContainer.appendChild(btn);
    });
  }

  function showUserMessage(text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg user-msg';
    msgDiv.innerHTML = `
      <div class="chat-msg-bubble">${text}</div>
    `;
    chatbotMessages.appendChild(msgDiv);
    scrollToBottom();
  }

  function showBotMessage(text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg bot-msg';
    msgDiv.innerHTML = `
      <div class="chat-msg-avatar">RK</div>
      <div class="chat-msg-bubble">${text}</div>
    `;
    chatbotMessages.appendChild(msgDiv);
    scrollToBottom();
  }

  function scrollToBottom() {
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function handleUserQuery(query) {
    const q = query.toLowerCase();
    
    // Check if the query is a lead capture trigger (for custom collection database showing)
    let leadCollected = false;
    let leadName = "";
    
    if (q.includes('sharara')) {
      showBotMessage(`
        <strong>Trending Shararas at RK Boutique:</strong><br><br>
        1. <strong>Mubina Georgette Sharara Set</strong> (Fuchsia Pink, ₹3,499) - Featured goth-patti work, perfect for brides/guests.<br>
        2. <strong>Royal Indigo Mirror Work Suit</strong> (₹3,850) - Heavy rayon crêpe, mirror work trim.<br><br>
        <button onclick="window.scrollToSection('best-sellers')" class="btn btn-gold btn-xs" style="margin-top:5px; font-size:11px; padding:4px 10px;">Browse Best Sellers</button>
      `);
    } else if (q.includes('wedding') || q.includes('festive') || q.includes('diwali') || q.includes('wear')) {
      showBotMessage(`
        <strong>Our Royal Wedding Collection picks:</strong><br><br>
        • <strong>Zari Organza Wedding Lehenga</strong> (Powder Blue, ₹5,800) - Heavy zari detailing, pure silk lining.<br>
        • <strong>Shanaya Velvet Zardozi Kurta Set</strong> (Deep Maroon, ₹4,200) - Luxurious velvet with royal zardozi handcraft.<br><br>
        We also offer <strong>Custom Orders & Designs</strong>! WhatsApp our designer now with your dream dress photo.
      `);
    } else if (q.includes('size') || q.includes('fit') || q.includes('stitch') || q.includes('custom')) {
      showBotMessage(`
        <strong>Perfect Fit Guarantee:</strong><br><br>
        • We stock sizes from <strong>S (36) to XXL (44)</strong>.<br>
        • <strong>Custom Tailoring & Alteration:</strong> Every purchase includes free minor alterations to fit your exact body measurements.<br>
        • You can submit custom measurements directly on WhatsApp after ordering! Our Mumbai master tailors will handle the rest.
      `);
    } else if (q.includes('visit') || q.includes('address') || q.includes('store') || q.includes('location') || q.includes('where')) {
      showBotMessage(`
        <strong>Visit RK Boutique in Mumbai:</strong><br><br>
        📍 Shop No. 7, Maitri Heights, Marve Road, Malad West, Mumbai, MH - 400064<br>
        📞 Phone: +91 9867426461<br>
        🕒 Timings: 11:00 AM - 9:00 PM (Open All Days)<br><br>
        We would love to show you our exclusive in-store designer stock!
      `);
    } else {
      showBotMessage(`
        Thank you for reaching out to RK Boutique! ✨<br><br>
        We are Malad's favorite women's fashion destination with 25.6k+ Instagram followers.<br><br>
        Please feel free to ask about our <strong>Sharara Sets</strong>, <strong>Wedding Wear</strong>, <strong>Sizing</strong>, or how to <strong>Visit the Store</strong>, or text us directly on WhatsApp for immediate styling advice!
      `);
    }
  }
}
