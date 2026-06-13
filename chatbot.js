/**
 * GNO FIREBLADE - Floating AI Chatbot Widget (Fireblade Assistant)
 * Injectable luxury helper that offers pre-programmed Q&A and conversational booking.
 */

(function () {
    // Inject Chatbot HTML and CSS dynamically to ensure zero-setup installation
    const style = document.createElement('style');
    style.textContent = `
        /* Floating Widget Toggle */
        .chatbot-toggle {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: linear-gradient(135deg, #D4AF37, #C9A032);
            color: #111111;
            box-shadow: 0 8px 24px rgba(212, 175, 55, 0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 9999;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            border: 2px solid #111111;
        }
        .chatbot-toggle:hover {
            transform: scale(1.1) translateY(-3px);
            box-shadow: 0 12px 28px rgba(212, 175, 55, 0.5);
        }
        .chatbot-toggle i {
            font-size: 24px;
        }
        .chatbot-toggle .unread-badge {
            position: absolute;
            top: -2px;
            right: -2px;
            background: #FF3B30;
            color: #FFFFFF;
            font-size: 10px;
            font-weight: bold;
            padding: 4px 7px;
            border-radius: 10px;
            border: 2px solid #111111;
        }

        /* Chat Window */
        .chatbot-window {
            position: fixed;
            bottom: 105px;
            right: 30px;
            width: 380px;
            height: 550px;
            background: #1a1a1a;
            border: 1px solid rgba(214, 175, 55, 0.3);
            border-radius: 16px;
            box-shadow: 0 12px 36px rgba(0, 0, 0, 0.5);
            display: flex;
            flex-direction: column;
            overflow: hidden;
            z-index: 9998;
            opacity: 0;
            transform: translateY(20px) scale(0.95);
            pointer-events: none;
            transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        .chatbot-window.active {
            opacity: 1;
            transform: translateY(0) scale(1);
            pointer-events: all;
        }

        /* Header */
        .chat-header {
            background: #111111;
            border-bottom: 1px solid rgba(214, 175, 55, 0.2);
            padding: 15px 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .chat-profile {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        .chat-avatar {
            width: 36px;
            height: 36px;
            background: radial-gradient(circle, #D4AF37 0%, #C9A032 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #111111;
            font-weight: bold;
            font-size: 16px;
            border: 1px solid #111111;
        }
        .chat-info h4 {
            font-family: 'Playfair Display', serif;
            color: #FFFFFF;
            margin: 0;
            font-size: 15px;
            letter-spacing: 0.5px;
        }
        .chat-status {
            font-size: 11px;
            color: #D4AF37;
            display: flex;
            align-items: center;
            gap: 5px;
            margin-top: 2px;
        }
        .chat-status::before {
            content: '';
            display: inline-block;
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #4CD964;
        }
        .chat-close {
            background: none;
            border: none;
            color: #888888;
            cursor: pointer;
            font-size: 18px;
            transition: color 0.2s;
            padding: 5px;
        }
        .chat-close:hover {
            color: #D4AF37;
        }

        /* Message Area */
        .chat-messages {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 12px;
            background-color: #161616;
            scroll-behavior: smooth;
        }

        /* Scrollbar */
        .chat-messages::-webkit-scrollbar {
            width: 5px;
        }
        .chat-messages::-webkit-scrollbar-track {
            background: #111111;
        }
        .chat-messages::-webkit-scrollbar-thumb {
            background: #D4AF37;
            border-radius: 3px;
        }

        /* Individual Messages */
        .chat-bubble {
            max-width: 80%;
            padding: 12px 16px;
            border-radius: 12px;
            font-size: 13.5px;
            line-height: 1.5;
            word-wrap: break-word;
        }
        .chat-bubble.bot {
            background: #222222;
            color: #EEEEEE;
            border-top-left-radius: 2px;
            border: 1px solid rgba(255, 255, 255, 0.05);
            align-self: flex-start;
        }
        .chat-bubble.user {
            background: linear-gradient(135deg, #D4AF37, #C9A032);
            color: #111111;
            border-top-right-radius: 2px;
            align-self: flex-end;
            font-weight: 500;
        }

        /* Quick Reply Cards & Buttons */
        .quick-replies {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 5px;
            align-self: flex-start;
            width: 100%;
        }
        .quick-btn {
            background: #1e1e1e;
            color: #D4AF37;
            border: 1px solid rgba(214, 175, 55, 0.3);
            border-radius: 20px;
            padding: 8px 14px;
            font-size: 12px;
            cursor: pointer;
            transition: all 0.2s;
            font-family: 'Inter', sans-serif;
            text-align: left;
        }
        .quick-btn:hover {
            background: #D4AF37;
            color: #111111;
            border-color: #D4AF37;
            transform: translateY(-1px);
        }

        /* Input Area */
        .chat-input-area {
            background: #111111;
            padding: 12px 15px;
            border-top: 1px solid rgba(214, 175, 55, 0.2);
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .chat-text-input {
            flex: 1;
            background: #1a1a1a;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 22px;
            padding: 10px 16px;
            color: #FFFFFF;
            font-size: 13px;
            outline: none;
            transition: border-color 0.2s;
            font-family: 'Inter', sans-serif;
        }
        .chat-text-input:focus {
            border-color: #D4AF37;
        }
        .chat-send-btn {
            background: #D4AF37;
            color: #111111;
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }
        .chat-send-btn:hover {
            background: #FFFFFF;
            transform: scale(1.05);
        }

        /* Inline Choice Grid in Chat */
        .chat-choice-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 8px;
            width: 100%;
            margin-top: 10px;
        }
        .choice-item-btn {
            background: #111111;
            border: 1px solid rgba(214, 175, 55, 0.3);
            border-radius: 8px;
            padding: 10px;
            color: #FFFFFF;
            cursor: pointer;
            text-align: left;
            transition: all 0.2s;
            font-size: 12px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .choice-item-btn:hover {
            background: rgba(214, 175, 55, 0.1);
            border-color: #D4AF37;
        }
        .choice-item-btn strong {
            color: #D4AF37;
        }

        /* Responsive */
        @media (max-width: 450px) {
            .chatbot-window {
                bottom: 0;
                right: 0;
                width: 100%;
                height: 100%;
                border-radius: 0;
                border: none;
            }
            .chatbot-toggle {
                bottom: 20px;
                right: 20px;
            }
        }
    `;
    document.head.appendChild(style);

    // Initial default prices in chatbot context (syncs with localStorage later)
    let servicePrices = {
        haircut: 35,
        beard: 20,
        combo: 50,
        kids: 25,
        grooming: 60,
        mobile: 75
    };

    // Load active prices from localstorage if available
    function updatePricesFromStorage() {
        const storedPrices = localStorage.getItem('gno_fireblade_prices');
        if (storedPrices) {
            try {
                servicePrices = JSON.parse(storedPrices);
            } catch (e) {
                console.error("Chatbot failed to parse stored prices", e);
            }
        }
    }

    // Dynamic UI Creation
    const toggle = document.createElement('div');
    toggle.className = 'chatbot-toggle';
    toggle.id = 'chatbotToggleBtn';
    toggle.innerHTML = `
        <i class="far fa-comments"></i>
        <div class="unread-badge" id="chatUnreadBadge" style="display: none;">1</div>
    `;

    const chatWindow = document.createElement('div');
    chatWindow.className = 'chatbot-window';
    chatWindow.id = 'chatbotWindow';
    chatWindow.innerHTML = `
        <div class="chat-header">
            <div class="chat-profile">
                <div class="chat-avatar">F</div>
                <div class="chat-info">
                    <h4>Fireblade Assistant</h4>
                    <div class="chat-status">Ready to serve</div>
                </div>
            </div>
            <button class="chat-close" id="chatbotCloseBtn" aria-label="Minimize Chat"><i class="fas fa-times"></i></button>
        </div>
        <div class="chat-messages" id="chatbotMessages">
            <!-- Dynamic Messages Go Here -->
        </div>
        <div class="chat-input-area">
            <input type="text" class="chat-text-input" id="chatbotInput" placeholder="Type your grooming question..." aria-label="Chat input text">
            <button class="chat-send-btn" id="chatbotSendBtn" aria-label="Send message"><i class="fas fa-paper-plane"></i></button>
        </div>
    `;

    document.body.appendChild(toggle);
    document.body.appendChild(chatWindow);

    // Chat State variables
    const toggleBtn = document.getElementById('chatbotToggleBtn');
    const closeBtn = document.getElementById('chatbotCloseBtn');
    const chatbotWin = document.getElementById('chatbotWindow');
    const msgContainer = document.getElementById('chatbotMessages');
    const chatInput = document.getElementById('chatbotInput');
    const sendBtn = document.getElementById('chatbotSendBtn');
    const unreadBadge = document.getElementById('chatUnreadBadge');

    let isMinimized = true;
    let unreadCount = 1;

    // Automated Booking State Machine
    let bookingFlow = {
        isActive: false,
        step: 0,
        data: {
            serviceCode: '',
            serviceName: '',
            price: 0,
            date: '',
            timeSlot: '',
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            notes: 'Booked via Fireblade AI Assistant Widget.'
        }
    };

    // Preset Q&As
    const knowledgeBase = {
        pricing: function () {
            updatePricesFromStorage();
            return `Here are GNO FIREBLADE's premium service prices:<br><br>
            • ✂️ <strong>Signature Haircut:</strong> $${servicePrices.haircut}<br>
            • 🧔 <strong>Master Beard Trim:</strong> $${servicePrices.beard}<br>
            • 👑 <strong>The Royal Combo:</strong> $${servicePrices.combo}<br>
            • 👶 <strong>Young Gentlemen (Under 12):</strong> $${servicePrices.kids}<br>
            • 💎 <strong>Premium Executive Treatment:</strong> $${servicePrices.grooming}<br>
            • 🚚 <strong>VIP Mobile Barber:</strong> $${servicePrices.mobile} (Delivered to your home/office)`;
        },
        hours: `We are ready to groom you during the following hours:<br><br>
        • <strong>Monday - Saturday:</strong> 9:00 AM - 7:00 PM<br>
        • <strong>Sunday:</strong> 10:00 AM - 5:00 PM<br><br>
        We recommend scheduling at least 24 hours in advance.`,
        location: `Our primary luxury lounge is located at:<br><br>
        📍 <strong>8900 Miramar Parkway, Miramar, FL 33025</strong><br><br>
        We also provide premium mobile barber visits across Pembroke Pines, Hollywood, Miami Gardens, and North Miami Beach.`,
        contact: `You can reach our crew instantly via:<br><br>
        • 📞 <strong>Phone Call:</strong> (786) 704-7877<br>
        • 📧 <strong>Email:</strong> info@gnofireblade.com<br>
        • 🌐 <strong>Instagram:</strong> @gnofireblade<br><br>
        Need immediate response? Give us a call!`
    };

    // Toggle logic
    toggleBtn.addEventListener('click', () => {
        isMinimized = !isMinimized;
        if (!isMinimized) {
            chatbotWin.classList.add('active');
            unreadBadge.style.display = 'none';
            unreadCount = 0;
            // Scroll to bottom
            msgContainer.scrollTop = msgContainer.scrollHeight;
        } else {
            chatbotWin.classList.remove('active');
        }
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        isMinimized = true;
        chatbotWin.classList.remove('active');
    });

    // Helper to send bot text
    function appendBotMessage(htmlContent) {
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble bot animate-on-scroll scale-up';
        bubble.innerHTML = htmlContent;
        msgContainer.appendChild(bubble);
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }

    // Helper to send user text
    function appendUserMessage(text) {
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble user';
        bubble.textContent = text;
        msgContainer.appendChild(bubble);
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }

    // Inject Quick Reply Button Row
    function appendQuickReplies(replies) {
        const wrapper = document.createElement('div');
        wrapper.className = 'quick-replies animate-on-scroll fade-in';
        
        replies.forEach(reply => {
            const btn = document.createElement('button');
            btn.className = 'quick-btn';
            btn.textContent = reply.text;
            btn.addEventListener('click', () => {
                // Remove this reply block once clicked
                wrapper.remove();
                handleUserResponse(reply.text, reply.value);
            });
            wrapper.appendChild(btn);
        });
        
        msgContainer.appendChild(wrapper);
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }

    // Initialize Unread Toast on Startup after 3 seconds
    setTimeout(() => {
        if (isMinimized) {
            unreadBadge.style.display = 'block';
            unreadBadge.textContent = '1';
        }
    }, 4000);

    // Initial Greeting
    function initGreeting() {
        msgContainer.innerHTML = '';
        appendBotMessage("Salutations, sir! Welcome to GNO FIREBLADE's assistant portal. How can we elevate your look today?");
        appendQuickReplies([
            { text: "✂️ Services & Pricing", value: "KB_PRICING" },
            { text: "📅 Schedule Seat Now", value: "FLOW_BOOK" },
            { text: "📍 Hours & Location", value: "KB_HOURS" },
            { text: "📞 Contact Info", value: "KB_CONTACT" }
        ]);
    }

    initGreeting();

    // Core Router of user messages
    function handleUserResponse(userText, specialValue = null) {
        appendUserMessage(userText);

        // Simulate typing delay
        setTimeout(() => {
            if (specialValue) {
                routeSpecialAction(specialValue);
                return;
            }

            // Fallback content-based matching
            const text = userText.toLowerCase();
            
            // If currently in conversational booking flow, feed the input to booking state
            if (bookingFlow.isActive) {
                processBookingStep(userText);
                return;
            }

            if (text.includes('price') || text.includes('pricing') || text.includes('cost') || text.includes('menu') || text.includes('service')) {
                appendBotMessage(knowledgeBase.pricing());
                showMainOptions();
            } else if (text.includes('hour') || text.includes('open') || text.includes('schedule') || text.includes('sunday')) {
                appendBotMessage(knowledgeBase.hours());
                showMainOptions();
            } else if (text.includes('map') || text.includes('location') || text.includes('address') || text.includes('where')) {
                appendBotMessage(knowledgeBase.location());
                showMainOptions();
            } else if (text.includes('phone') || text.includes('contact') || text.includes('call') || text.includes('email')) {
                appendBotMessage(knowledgeBase.contact());
                showMainOptions();
            } else if (text.includes('book') || text.includes('appointment') || text.includes('reserve')) {
                routeSpecialAction("FLOW_BOOK");
            } else {
                appendBotMessage("I understand, sir. GNO FIREBLADE delivers premium precision grooming. Feel free to use our quick options or type specific queries below.");
                showMainOptions();
            }
        }, 600);
    }

    function showMainOptions() {
        appendQuickReplies([
            { text: "📅 Book Grooming Session", value: "FLOW_BOOK" },
            { text: "💰 View Menu Prices", value: "KB_PRICING" },
            { text: "📍 Operating Hours", value: "KB_HOURS" },
            { text: "📞 Direct Crew Contact", value: "KB_CONTACT" }
        ]);
    }

    function routeSpecialAction(actionCode) {
        switch (actionCode) {
            case "KB_PRICING":
                appendBotMessage(knowledgeBase.pricing());
                showMainOptions();
                break;
            case "KB_HOURS":
                appendBotMessage(knowledgeBase.hours());
                showMainOptions();
                break;
            case "KB_CONTACT":
                appendBotMessage(knowledgeBase.contact());
                showMainOptions();
                break;
            case "FLOW_BOOK":
                startConversationalBooking();
                break;
            default:
                initGreeting();
        }
    }

    // ==========================================
    // AUTOMATED CONVERSATIONAL BOOKING FLOW
    // ==========================================

    function startConversationalBooking() {
        updatePricesFromStorage();
        bookingFlow.isActive = true;
        bookingFlow.step = 1;
        
        appendBotMessage("Splendid choice, sir! Let's arrange your seat. Which premium service would you like to reserve?");
        
        // Provide clickable options for services
        appendQuickReplies([
            { text: `Signature Haircut ($${servicePrices.haircut})`, value: "BOOK_SRV_haircut" },
            { text: `Master Beard Trim ($${servicePrices.beard})`, value: "BOOK_SRV_beard" },
            { text: `The Royal Combo ($${servicePrices.combo})`, value: "BOOK_SRV_combo" },
            { text: `Young Gentlemen ($${servicePrices.kids})`, value: "BOOK_SRV_kids" },
            { text: `Premium Executive ($${servicePrices.grooming})`, value: "BOOK_SRV_grooming" },
            { text: `VIP Mobile Barber ($${servicePrices.mobile})`, value: "BOOK_SRV_mobile" }
        ]);
    }

    function processBookingStep(input) {
        // Step 1: Handle Service Selection (if typed instead of quick button click)
        if (bookingFlow.step === 1) {
            let matched = false;
            const text = input.toLowerCase();
            const keys = {
                haircut: ['haircut', 'cut', 'fade', 'classic'],
                beard: ['beard', 'shave', 'trim', 'brush'],
                combo: ['combo', 'royal', 'haircut beard'],
                kids: ['kids', 'young', 'gentlemen', 'child'],
                grooming: ['executive', 'grooming', 'charcoal', 'mask'],
                mobile: ['mobile', 'truck', 'home', 'office']
            };

            for (let code in keys) {
                if (keys[code].some(keyword => text.includes(keyword))) {
                    saveServiceInFlow(code);
                    matched = true;
                    break;
                }
            }

            if (!matched) {
                // Default fallback to haircut
                saveServiceInFlow('haircut');
            }
            return;
        }

        // Step 2: Handle Date selection
        if (bookingFlow.step === 2) {
            // Check if input looks like a date or "tomorrow", "today", etc.
            let selectedDate = new Date();
            if (input.toLowerCase().includes('tomorrow')) {
                selectedDate.setDate(selectedDate.getDate() + 1);
            } else {
                // Try parsing date
                const parsed = Date.parse(input);
                if (!isNaN(parsed)) {
                    selectedDate = new Date(parsed);
                } else {
                    // Default to next day
                    selectedDate.setDate(selectedDate.getDate() + 1);
                }
            }

            // Format date YYYY-MM-DD
            const yyyy = selectedDate.getFullYear();
            const mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
            const dd = String(selectedDate.getDate()).padStart(2, '0');
            const dateStr = `${yyyy}-${mm}-${dd}`;
            
            bookingFlow.data.date = dateStr;
            bookingFlow.step = 3;

            appendBotMessage(`Locked date: <strong>${dateStr}</strong>.<br><br>Now, choose your preferred 1-hour session time slot (9:00 AM to 6:00 PM):`);
            
            // Suggest time slots
            appendQuickReplies([
                { text: "9:00 AM", value: "BOOK_TIME_09:00 AM" },
                { text: "11:00 AM", value: "BOOK_TIME_11:00 AM" },
                { text: "1:00 PM", value: "BOOK_TIME_01:00 PM" },
                { text: "3:00 PM", value: "BOOK_TIME_03:00 PM" },
                { text: "5:00 PM", value: "BOOK_TIME_05:00 PM" }
            ]);
            return;
        }

        // Step 3: Handle Time slot
        if (bookingFlow.step === 3) {
            bookingFlow.data.timeSlot = input;
            bookingFlow.step = 4;
            appendBotMessage(`Slot locked for <strong>${input}</strong>.<br><br>Please provide your <strong>First Name</strong> and <strong>Last Name</strong> to register:`);
            return;
        }

        // Step 4: Handle Name
        if (bookingFlow.step === 4) {
            const names = input.split(' ');
            bookingFlow.data.firstName = names[0] || 'Groomed';
            bookingFlow.data.lastName = names[1] || 'Gentleman';
            bookingFlow.step = 5;
            
            appendBotMessage(`Pleasure to serve you, <strong>${bookingFlow.data.firstName} ${bookingFlow.data.lastName}</strong>.<br><br>Please provide your contact <strong>Email Address</strong> so we can dispatch the simulated receipt:`);
            return;
        }

        // Step 5: Handle Email
        if (bookingFlow.step === 5) {
            bookingFlow.data.email = input;
            bookingFlow.step = 6;
            
            appendBotMessage("Perfect. Lastly, what is your secure <strong>Phone Number</strong> for direct SMS notifications?");
            return;
        }

        // Step 6: Handle Phone and Save Booking!
        if (bookingFlow.step === 6) {
            bookingFlow.data.phone = input;
            
            // Finalize Booking
            saveCompletedBooking();
            return;
        }
    }

    // Helper to map and save service
    function saveServiceInFlow(serviceCode) {
        updatePricesFromStorage();
        const namesMap = {
            haircut: "Signature Haircut",
            beard: "Master Beard Trim",
            combo: "The Royal Combo",
            kids: "Young Gentlemen (Under 12)",
            grooming: "Premium Executive",
            mobile: "VIP Mobile Barber"
        };

        bookingFlow.data.serviceCode = serviceCode;
        bookingFlow.data.serviceName = namesMap[serviceCode] || "Signature Haircut";
        bookingFlow.data.price = servicePrices[serviceCode] || 35;
        bookingFlow.step = 2;

        appendBotMessage(`Got it, <strong>${bookingFlow.data.serviceName} ($${bookingFlow.data.price})</strong>.<br><br>Which day would you like to book? (e.g., type <em>Tomorrow</em>, or input a date like <em>2026-06-25</em>):`);
    }

    // Triggered upon clicking quick selection buttons
    msgContainer.addEventListener('click', (e) => {
        const target = e.target;
        if (target.classList.contains('quick-btn') || target.closest('.quick-btn')) {
            // Quick reply buttons are handled in appendQuickReplies click listener.
        }
    });

    // Intercept quick selections from specific values
    function routeBookingQuickButtons(val) {
        if (val.startsWith("BOOK_SRV_")) {
            const code = val.replace("BOOK_SRV_", "");
            saveServiceInFlow(code);
        } else if (val.startsWith("BOOK_TIME_")) {
            const time = val.replace("BOOK_TIME_", "");
            bookingFlow.data.timeSlot = time;
            bookingFlow.step = 4;
            appendBotMessage(`Time locked: <strong>${time}</strong>.<br><br>Please provide your <strong>First Name and Last Name</strong> (e.g. John Doe):`);
        }
    }

    // Override the handleUserResponse special values for booking steps
    const originalRoute = routeSpecialAction;
    routeSpecialAction = function (actionCode) {
        if (actionCode.startsWith("BOOK_SRV_") || actionCode.startsWith("BOOK_TIME_")) {
            routeBookingQuickButtons(actionCode);
        } else {
            originalRoute(actionCode);
        }
    };

    function saveCompletedBooking() {
        // Generate random booking ID
        const randNum = Math.floor(1000 + Math.random() * 9000);
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const randChar = chars[Math.floor(Math.random() * chars.length)];
        const bookingID = `GF-${randNum}-${randChar}`;
        
        // Assemble booking object
        const newBooking = {
            id: bookingID,
            service: bookingFlow.data.serviceCode,
            serviceName: bookingFlow.data.serviceName,
            price: bookingFlow.data.price,
            date: bookingFlow.data.date,
            time: bookingFlow.data.timeSlot,
            firstName: bookingFlow.data.firstName,
            lastName: bookingFlow.data.lastName,
            email: bookingFlow.data.email,
            phone: bookingFlow.data.phone,
            notes: bookingFlow.data.notes,
            status: 'PENDING',
            createdAt: new Date().toISOString()
        };

        // Read existing bookings from localStorage
        let existing = [];
        const stored = localStorage.getItem('gno_fireblade_bookings');
        if (stored) {
            try {
                existing = JSON.parse(stored);
            } catch (e) {
                existing = [];
            }
        }

        existing.push(newBooking);
        localStorage.setItem('gno_fireblade_bookings', JSON.stringify(existing));

        // Display Success Summary
        appendBotMessage(`
            🎉 <strong>RESERVATION SECURED SUCCESSFULLY!</strong><br><br>
            Your luxury appointment has been synced. Here is your receipt:<br>
            ------------------------------------<br>
            🎫 <strong>Booking ID:</strong> <strong style="color: #D4AF37;">${newBooking.id}</strong><br>
            ✂️ <strong>Service:</strong> ${newBooking.serviceName}<br>
            💰 <strong>Price:</strong> $${newBooking.price}.00<br>
            📅 <strong>Date:</strong> ${newBooking.date}<br>
            ⏰ <strong>Time:</strong> ${newBooking.time}<br>
            👤 <strong>Client Name:</strong> ${newBooking.firstName} ${newBooking.lastName}<br>
            ------------------------------------<br>
            📧 <em>A confirmation notice has been simulated and dispatched to ${newBooking.email}.</em>
        `);

        // Trigger global toaster notification if page script is loaded
        if (typeof showToast === 'function') {
            showToast(`GNO AI Chat booked appointment for ${newBooking.firstName}! ID: ${newBooking.id}`, 'success');
            showToast(`Simulated confirmation email dispatched to ${newBooking.email}`, 'info');
        } else {
            // inline fallback
            alert(`Booking Confirmation: Simulated email dispatched to ${newBooking.email}`);
        }

        // Reset Flow
        bookingFlow.isActive = false;
        bookingFlow.step = 0;

        setTimeout(() => {
            appendBotMessage("Is there anything else I can help you with today, sir?");
            showMainOptions();
        }, 1500);
    }

    // Input handlers
    function submitTextMessage() {
        const text = chatInput.value.trim();
        if (!text) return;
        chatInput.value = '';

        if (bookingFlow.isActive) {
            handleUserResponse(text);
        } else {
            handleUserResponse(text);
        }
    }

    sendBtn.addEventListener('click', submitTextMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            submitTextMessage();
        }
    });

})();
