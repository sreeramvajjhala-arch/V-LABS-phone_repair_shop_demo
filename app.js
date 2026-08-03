/* ==========================================================================
   JAGADAMBA MOBILIES & REPAIRS - INTERACTIVE APPLICATION LOGIC
   V Labs Split-Screen AI Demo Engine & UI Handlers
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. DOM ELEMENT REFERENCES
       -------------------------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    const chatMessages = document.getElementById('chat-messages');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const quickPrompts = document.querySelectorAll('.prompt-chip');
    
    const crmTableBody = document.getElementById('crm-table-body');
    const crmTotalCount = document.getElementById('crm-total-count');
    
    const leadForm = document.getElementById('lead-form');
    const leadName = document.getElementById('lead-name');
    const leadPhone = document.getElementById('lead-phone');
    const leadDevice = document.getElementById('lead-device');
    
    const branchPills = document.querySelectorAll('.branch-pill');
    const branchTitle = document.getElementById('branch-title');
    const branchAddress = document.getElementById('branch-address');
    const branchHours = document.getElementById('branch-hours');
    const branchContact = document.getElementById('branch-contact');
    const mapIframe = document.getElementById('map-iframe');
    
    const faqItems = document.querySelectorAll('.faq-item');

    let totalLeadCount = 4;

    /* --------------------------------------------------------------------------
       STRUCTURED TELEMETRY & OBSERVABILITY ENGINE
       -------------------------------------------------------------------------- */
    const telemetryLogger = {
        logEvent: function(eventName, data) {
            const payload = {
                event: eventName,
                requestId: 'req-' + Math.random().toString(36).substr(2, 9),
                timestamp: new Date().toISOString(),
                ...data
            };
            console.log("[TELEMETRY]", JSON.stringify(payload));
        }
    };


    /* --------------------------------------------------------------------------
       2. BRANCH LOCATOR DATA
       -------------------------------------------------------------------------- */
    const branchData = {
        jagadamba: {
            title: "Jagadamba Junction Main Branch",
            address: "<i class='fa-solid fa-map-pin'></i> Door No. 28-10-12, Main Road, Near Jagadamba Theatre, Visakhapatnam - 530002",
            hours: "<i class='fa-solid fa-clock'></i> Open Daily: 9:30 AM – 9:30 PM",
            contact: "<i class='fa-solid fa-phone'></i> Call Store: +91 891 275 8899",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3799.8829037248175!2d83.3025!3d17.7125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39433b934789ab%3A0x88487b3240d4f3b7!2sJagadamba%20Junction%2C%20Visakhapatnam!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
        },
        rtc: {
            title: "RTC Complex Express Hub",
            address: "<i class='fa-solid fa-map-pin'></i> Shop 14, Commercial Complex, Opposite RTC Complex Bus Station, Visakhapatnam - 530020",
            hours: "<i class='fa-solid fa-clock'></i> Open Daily: 9:00 AM – 9:00 PM",
            contact: "<i class='fa-solid fa-phone'></i> Call Store: +91 891 279 4433",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3799.754!2d83.307!3d17.725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a394326!2sRTC%20Complex%2C%20Visakhapatnam!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
        },
        daba: {
            title: "Daba Gardens Tech Center",
            address: "<i class='fa-solid fa-map-pin'></i> Plot 45, Mobile Plaza, Daba Gardens Main Road, Visakhapatnam - 530020",
            hours: "<i class='fa-solid fa-clock'></i> Open Daily: 10:00 AM – 9:00 PM",
            contact: "<i class='fa-solid fa-phone'></i> Call Store: +91 891 256 1122",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3799.820!2d83.301!3d17.718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a394311!2sDaba%20Gardens%2C%20Visakhapatnam!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
        }
    };

    /* --------------------------------------------------------------------------
       3. SMOOTH SCROLL FOCUS & CONTEXT PASSING
       -------------------------------------------------------------------------- */
    // All triggers for AI demo (Nav CTA, Hero Button, Floating FAB)
    document.querySelectorAll('.trigger-demo').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const href = btn.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetSec = document.querySelector(href);
                if (targetSec) {
                    targetSec.scrollIntoView({ behavior: 'smooth' });
                }
            }
            
            const presetMsg = btn.dataset.message;
            if (presetMsg && chatInput) {
                chatInput.value = presetMsg;
                chatInput.focus();
            }
        });
    });

    // Service cards click handlers
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', () => {
            const demoSection = document.getElementById('vlabs-split-screen-demo');
            if (demoSection) {
                demoSection.scrollIntoView({ behavior: 'smooth' });
            }
            const msg = card.dataset.msg || `Hi! I need a quote for ${card.dataset.service}.`;
            if (chatInput) {
                chatInput.value = msg;
                chatInput.focus();
                // Send automatically after 400ms scroll delay
                setTimeout(() => {
                    handleSendMessage(msg, "Customer (Service Selection)");
                }, 400);
            }
        });
    });

    // Quick prompt chips
    quickPrompts.forEach(chip => {
        chip.addEventListener('click', () => {
            const msg = chip.dataset.msg;
            if (msg) {
                handleSendMessage(msg);
            }
        });
    });

    /* --------------------------------------------------------------------------
       4. INTERACTIVE WHATSAPP AI CHAT ENGINE & CRM SYNC
       -------------------------------------------------------------------------- */
    if (chatForm) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const messageText = chatInput.value.trim();
            if (messageText) {
                handleSendMessage(messageText);
                chatInput.value = '';
            }
        });
    }

    function getCurrentTimeStr() {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return `${hours}:${minutes} ${ampm}`;
    }

    function appendUserBubble(text, sender = "You") {
        const timeStr = getCurrentTimeStr();
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble user-bubble';
        bubble.innerHTML = `
            <div class="bubble-sender">${sender}</div>
            <div class="bubble-text">${escapeHtml(text)}</div>
            <div class="bubble-time">${timeStr}</div>
        `;
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function appendBotBubble(htmlText) {
        const timeStr = getCurrentTimeStr();
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble bot-bubble';
        bubble.innerHTML = `
            <div class="bubble-sender">Jagadamba AI</div>
            <div class="bubble-text">${htmlText}</div>
            <div class="bubble-time">${timeStr}</div>
        `;
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showTypingIndicator() {
        const timeStr = getCurrentTimeStr();
        const indicator = document.createElement('div');
        indicator.className = 'chat-bubble bot-bubble typing-bubble';
        indicator.id = 'typing-indicator';
        indicator.innerHTML = `
            <div class="bubble-sender">Jagadamba AI</div>
            <div class="typing-dots">
                <span></span><span></span><span></span>
            </div>
        `;
        chatMessages.appendChild(indicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    function handleSendMessage(userMsgText, senderName = "You") {
        appendUserBubble(userMsgText, senderName);

        // Show typing indicator delay for realistic WhatsApp feel
        showTypingIndicator();

        setTimeout(() => {
            removeTypingIndicator();
            processAiResponse(userMsgText);
        }, 750);
    }

    function processAiResponse(userMsg) {
        const lowerMsg = userMsg.toLowerCase();
        let replyHtml = "";
        let quotePrice = "₹2,500";
        let deviceCategory = "Phone Repair";
        let assignedBranch = "Jagadamba Jct";
        let statusBadge = "Confirmed";

        if (lowerMsg.includes("jagadamba") || lowerMsg.includes("rtc") || lowerMsg.includes("daba") || lowerMsg.includes("slot") || lowerMsg.includes("book")) {
            const bookingId = "JAG-" + Math.floor(1000 + Math.random() * 9000);
            if (lowerMsg.includes("rtc")) assignedBranch = "RTC Complex";
            else if (lowerMsg.includes("daba")) assignedBranch = "Daba Gardens";
            else assignedBranch = "Jagadamba Jct";

            quotePrice = "₹2,800";
            deviceCategory = "Express Repair Slot";
            statusBadge = "Slot Booked";

            replyHtml = `
                🎉 <strong>Express Booking Confirmed!</strong><br><br>
                • <strong>Booking Ref ID:</strong> <span style="color:#FCE300; font-weight:700;">${bookingId}</span><br>
                • <strong>Branch Location:</strong> ${assignedBranch}<br>
                • <strong>Priority Slot:</strong> 30-Minute Guarantee<br>
                • <strong>Warranty:</strong> 6 Months Official Store Warranty<br><br>
                ⚡ <em>Your booking details have been automatically synced to our live Google Sheets CRM!</em>
            `;
        } else if (lowerMsg.includes("screen")) {
            quotePrice = "₹2,800";
            deviceCategory = userMsg.length > 25 ? userMsg : "iPhone 13 Screen Replacement";
            replyHtml = `
                ✅ <strong>Instant Repair Quote Generated!</strong><br><br>
                • <strong>Service:</strong> Original OLED Screen Replacement<br>
                • <strong>Part Grade:</strong> OEM Certified (Original Resolution & TrueTone)<br>
                • <strong>Turnaround:</strong> 25 Minutes<br>
                • <strong>Warranty:</strong> 6 Months Official Warranty<br>
                • <strong>Estimated Cost:</strong> <span style="color:#FCE300; font-weight:700;">${quotePrice}</span> (10% AI Booking Discount Applied!)<br><br>
                📍 <em>Reply with <strong>"Jagadamba"</strong>, <strong>"RTC Complex"</strong>, or <strong>"Daba Gardens"</strong> to lock in your express 30-minute slot!</em>
            `;
        } else if (lowerMsg.includes("battery")) {
            quotePrice = "₹1,600";
            deviceCategory = userMsg.length > 25 ? userMsg : "OnePlus 9 Battery Swap";
            replyHtml = `
                🔋 <strong>Battery Upgrade Quote:</strong><br><br>
                • <strong>Service:</strong> High-Capacity OEM Battery Swap<br>
                • <strong>Health Guarantee:</strong> 100% Health & Zero Overheating<br>
                • <strong>Turnaround:</strong> 20 Minutes<br>
                • <strong>Estimated Price:</strong> <span style="color:#FCE300; font-weight:700;">${quotePrice}</span><br><br>
                ⚡ Reply with your preferred branch (<em>Jagadamba Jct / RTC Complex / Daba Gardens</em>) to confirm your slot!
            `;
        } else if (lowerMsg.includes("water") || lowerMsg.includes("motherboard") || lowerMsg.includes("liquid")) {
            quotePrice = "₹3,500";
            deviceCategory = "Motherboard Liquid Repair";
            replyHtml = `
                💧 <strong>Level 3 Micro-Soldering Diagnostic:</strong><br><br>
                • <strong>Service:</strong> Ultrasonic Clean & IC Chip Repair<br>
                • <strong>Data Recovery:</strong> 95% Success Guaranteed<br>
                • <strong>Estimated Cost:</strong> <span style="color:#FCE300; font-weight:700;">${quotePrice}</span><br><br>
                🛡️ Your personal storage remains 100% protected. Reply with your branch to reserve a diagnostic slot!
            `;
        } else if (lowerMsg.includes("iphone") || lowerMsg.includes("refurbished") || lowerMsg.includes("buy")) {
            quotePrice = "₹28,500";
            deviceCategory = "Certified A+ Refurbished iPhone";
            replyHtml = `
                📱 <strong>Certified Refurbished Stock Available:</strong><br><br>
                • <strong>Grade:</strong> A+ Pristine (65-Point Quality Checked)<br>
                • <strong>Includes:</strong> Original Box, Fast Charger & 6-Month Store Warranty<br>
                • <strong>Starting Price:</strong> <span style="color:#FCE300; font-weight:700;">${quotePrice}</span><br><br>
                ✨ Reply with your branch location to check stock availability in person!
            `;
        } else {
            quotePrice = "₹2,200";
            deviceCategory = userMsg.length > 30 ? userMsg.substring(0, 28) + "..." : userMsg;
            replyHtml = `
                ⚡ <strong>Instant Express Quote:</strong><br><br>
                Thank you for contacting Jagadamba Mobiles! Based on your request, our certified technician estimate is <span style="color:#FCE300; font-weight:700;">${quotePrice}</span> with a 6-Month Store Warranty.<br><br>
                📍 Visit our stores at <strong>Jagadamba Junction</strong>, <strong>RTC Complex</strong>, or <strong>Daba Gardens</strong> for 30-minute repair.
            `;
        }

        appendBotBubble(replyHtml);
        
        telemetryLogger.logEvent("quote_generated", {
            query: userMsg.substring(0, 30),
            category: deviceCategory,
            quotePrice: quotePrice,
            branch: assignedBranch,
            status: statusBadge
        });

        // Live Google Sheets CRM Update Simulation
        setTimeout(() => {
            appendCrmRow("Live Customer", deviceCategory, quotePrice, assignedBranch, statusBadge);
            showCrmToast(deviceCategory, assignedBranch);
        }, 500);
    }

    function appendCrmRow(custName, issueDesc, estPrice, branchName, status = "Confirmed") {
        totalLeadCount++;
        if (crmTotalCount) {
            crmTotalCount.textContent = totalLeadCount;
        }

        telemetryLogger.logEvent("crm_lead_synced", {
            totalLeads: totalLeadCount,
            issue: issueDesc,
            branch: branchName,
            status: status
        });

        const timeStr = getCurrentTimeStr();
        const tr = document.createElement('tr');
        tr.className = 'crm-row crm-row-new';
        tr.innerHTML = `
            <td><span class="time-tag">${timeStr}</span></td>
            <td><strong>${escapeHtml(custName)}</strong><br><small>+91 9${Math.floor(10000 + Math.random() * 90000)} *****</small></td>
            <td>${escapeHtml(issueDesc)}</td>
            <td><span class="price-tag">${estPrice}</span></td>
            <td>${branchName}</td>
            <td><span class="status-badge ${status === 'Slot Booked' ? 'status-confirmed' : 'status-quoted'}">${status}</span></td>
        `;

        if (crmTableBody) {
            crmTableBody.insertBefore(tr, crmTableBody.firstChild);
        }
    }

    function showCrmToast(issue, branch) {
        let toast = document.getElementById('crm-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'crm-toast';
            toast.className = 'crm-toast';
            document.body.appendChild(toast);
        }
        toast.innerHTML = `<i class="fa-solid fa-bolt highlight-yellow"></i> <strong>V Labs CRM Sync:</strong> New Lead for <em>${escapeHtml(issue)}</em> at <strong>${branch}</strong>!`;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }

    /* --------------------------------------------------------------------------
       5. LEAD FORM SUBMISSION
       -------------------------------------------------------------------------- */
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameVal = leadName.value.trim();
            const phoneVal = leadPhone.value.trim();
            const deviceVal = leadDevice.value.trim();

            if (nameVal && deviceVal) {
                // Scroll to demo
                const demoSec = document.getElementById('vlabs-split-screen-demo');
                if (demoSec) {
                    demoSec.scrollIntoView({ behavior: 'smooth' });
                }

                const msgToSend = `Hi! I am ${nameVal} (${phoneVal}). I need a quote for ${deviceVal}.`;
                setTimeout(() => {
                    handleSendMessage(msgToSend, nameVal);
                }, 300);

                leadForm.reset();
            }
        });
    }

    /* --------------------------------------------------------------------------
       6. STORE LOCATOR BRANCH SWITCHER
       -------------------------------------------------------------------------- */
    branchPills.forEach(pill => {
        pill.addEventListener('click', () => {
            branchPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            const bKey = pill.dataset.branch;
            const data = branchData[bKey];

            if (data) {
                branchTitle.textContent = data.title;
                branchAddress.innerHTML = data.address;
                branchHours.innerHTML = data.hours;
                branchContact.innerHTML = data.contact;
                if (mapIframe) {
                    mapIframe.src = data.mapUrl;
                }
            }
        });
    });

    /* --------------------------------------------------------------------------
       7. FAQ ACCORDION TOGGLES
       -------------------------------------------------------------------------- */
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close other items
            faqItems.forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    /* --------------------------------------------------------------------------
       8. MOBILE MENU TOGGLE
       -------------------------------------------------------------------------- */
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            const isVisible = navLinks.style.display === 'flex';
            navLinks.style.display = isVisible ? 'none' : 'flex';
            if (!isVisible) {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = '#151515';
                navLinks.style.padding = '24px';
                navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
            }
        });
    }

    /* Helper Function */
    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, function(m) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            }[m];
        });
    }

});
