// ================================================================
// UNIVERSAL CHAT WIDGET - getyourtemplate.com
// ================================================================
// Multi-customer chat widget hosting service
// Connects to various n8n workflows and backends
// ================================================================

(function() {
    'use strict';
    
    // Get configuration from URL parameters
    const script = document.currentScript || document.querySelector('script[src*="getyourtemplate.com"]');
    const scriptSrc = script ? script.src : '';
    const urlParams = new URLSearchParams(scriptSrc.split('?')[1] || '');
    
    // Customer configuration
    const config = {
        customerId: urlParams.get('id') || 'demo',
        phone: urlParams.get('phone') || '(555) 123-4567',
        businessName: urlParams.get('business') || 'Your Business',
        webhookUrl: urlParams.get('webhook') || 'https://czarkamxxx.app.n8n.cloud/webhook/ca436bba-e4cf-43d0-afa4-d80541d06722/chat',
        primaryColor: urlParams.get('color') || '#2e7d32',
        accentColor: urlParams.get('accent') || '#4caf50',
        position: urlParams.get('position') || 'bottom-right',
        industry: urlParams.get('industry') || 'general',
        greeting: urlParams.get('greeting') || 'Hi! How can I help you today?'
    };
    
    // Industry-specific configurations
    const industryConfig = {
        'gutter': {
            businessName: 'Atlanta Gutter Guard Pros',
            icon: '🏠',
            greeting: 'Hi! I\'m here to help you with gutter guards, instant quotes, and scheduling. What\'s your name?',
            services: ['gutter guards', 'installation', 'quotes', 'repairs', 'cleaning'],
            webhookUrl: 'https://czarkamxxx.app.n8n.cloud/webhook/ca436bba-e4cf-43d0-afa4-d80541d06722/chat'
        },
        'contractor': {
            businessName: 'Home Improvement Pros',
            icon: '🔨',
            greeting: 'Hello! I can help you with quotes, scheduling, and project information. What\'s your name?',
            services: ['estimates', 'scheduling', 'project planning', 'materials']
        },
        'general': {
            businessName: config.businessName,
            icon: '💬',
            greeting: config.greeting,
            services: ['support', 'information', 'assistance']
        }
    };
    
    // Apply industry-specific settings
    const industrySettings = industryConfig[config.industry] || industryConfig['general'];
    Object.assign(config, industrySettings);
    
    // Remove any existing chat widgets
    function removeExistingChats() {
        const selectors = [
            '#universal-chat-widget',
            '#universal-chat-launcher',
            '[id*="chat-widget"]',
            '[id*="chat-launcher"]'
        ];
        
        selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => el.remove());
        });
    }
    
    // Create the chat widget
    function createUniversalChatWidget() {
        // Create chat container
        const chatContainer = document.createElement('div');
        chatContainer.id = 'universal-chat-widget';
        
        // Position styling
        const positions = {
            'bottom-right': { bottom: '20px', right: '20px' },
            'bottom-left': { bottom: '20px', left: '20px' },
            'top-right': { top: '20px', right: '20px' },
            'top-left': { top: '20px', left: '20px' }
        };
        const pos = positions[config.position] || positions['bottom-right'];
        
        chatContainer.style.cssText = `
            position: fixed;
            ${pos.bottom ? 'bottom: ' + pos.bottom : ''}
            ${pos.top ? 'top: ' + pos.top : ''}
            ${pos.right ? 'right: ' + pos.right : ''}
            ${pos.left ? 'left: ' + pos.left : ''}
            width: 360px;
            height: 520px;
            z-index: 999999;
            border-radius: 16px;
            box-shadow: 0 12px 40px rgba(0,0,0,0.15);
            background: white;
            display: none;
            flex-direction: column;
            overflow: hidden;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
            border: 1px solid #e0e0e0;
        `;
        
        // Create chat header
        const chatHeader = document.createElement('div');
        chatHeader.style.cssText = `
            background: linear-gradient(135deg, ${config.primaryColor}, ${config.accentColor});
            color: white;
            padding: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        `;
        chatHeader.innerHTML = `
            <div>
                <h3 style="margin:0;font-size:18px;font-weight:700;">${config.icon} ${config.businessName}</h3>
                <p style="margin:4px 0 0 0;font-size:13px;opacity:0.95;">Get Your Free Quote in Minutes!</p>
            </div>
            <button id="close-chat" style="background:rgba(255,255,255,0.2);border:none;color:white;font-size:24px;cursor:pointer;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:background 0.2s;">×</button>
        `;
        
        // Create messages container
        const messagesContainer = document.createElement('div');
        messagesContainer.id = 'chat-messages';
        messagesContainer.style.cssText = `
            flex: 1;
            padding: 20px;
            overflow-y: auto;
            background: #fafafa;
            display: flex;
            flex-direction: column;
            gap: 16px;
        `;
        
        // Add welcome message
        messagesContainer.innerHTML = `
            <div style="background: white; padding: 16px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); border-left: 4px solid ${config.accentColor};">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                    <span style="font-size: 20px;">${config.icon}</span>
                    <strong style="color: ${config.primaryColor};">AI Assistant</strong>
                </div>
                <p style="margin: 0; color: #555; line-height: 1.4;">
                    ${config.greeting}
                </p>
            </div>
        `;
        
        // Create input area
        const inputArea = document.createElement('div');
        inputArea.style.cssText = `
            padding: 20px;
            border-top: 1px solid #e0e0e0;
            background: white;
        `;
        inputArea.innerHTML = `
            <div style="display: flex; gap: 12px; align-items: flex-end;">
                <input type="text" id="chat-input" placeholder="Type your message..." 
                       style="flex: 1; padding: 14px 16px; border: 2px solid #e0e0e0; border-radius: 25px; outline: none; font-size: 14px; transition: border-color 0.2s;">
                <button id="send-btn" style="background: ${config.primaryColor}; color: white; border: none; padding: 14px 20px; border-radius: 25px; cursor: pointer; font-size: 14px; font-weight: 600; transition: all 0.2s;">
                    Send
                </button>
            </div>
        `;
        
        // Create floating launcher button
        const launcher = document.createElement('button');
        launcher.id = 'universal-chat-launcher';
        launcher.style.cssText = `
            position: fixed;
            ${pos.bottom ? 'bottom: ' + pos.bottom : ''}
            ${pos.top ? 'top: ' + pos.top : ''}
            ${pos.right ? 'right: ' + pos.right : ''}
            ${pos.left ? 'left: ' + pos.left : ''}
            width: 64px;
            height: 64px;
            border-radius: 50%;
            background: linear-gradient(135deg, ${config.primaryColor}, ${config.accentColor});
            color: white;
            border: none;
            cursor: pointer;
            box-shadow: 0 6px 20px rgba(46,125,50,0.4);
            z-index: 999998;
            font-size: 28px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            animation: gentle-pulse 3s infinite;
        `;
        launcher.innerHTML = '💬';
        launcher.title = `Chat with ${config.businessName} - Get Your Free Quote!`;
        
        // Add CSS animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes gentle-pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            #universal-chat-launcher:hover {
                transform: scale(1.1) !important;
                box-shadow: 0 8px 25px rgba(46,125,50,0.5) !important;
            }
            #chat-input:focus {
                border-color: ${config.accentColor} !important;
            }
            #send-btn:hover {
                background: ${config.primaryColor} !important;
                filter: brightness(0.9);
                transform: translateY(-1px);
            }
            #close-chat:hover {
                background: rgba(255,255,255,0.3) !important;
            }
        `;
        document.head.appendChild(style);
        
        // Event handlers
        launcher.addEventListener('click', () => {
            chatContainer.style.display = 'flex';
            launcher.style.display = 'none';
            setTimeout(() => {
                const input = document.getElementById('chat-input');
                if (input) input.focus();
            }, 100);
        });
        
        chatHeader.querySelector('#close-chat').addEventListener('click', () => {
            chatContainer.style.display = 'none';
            launcher.style.display = 'flex';
        });
        
        // Assemble and add to page
        chatContainer.appendChild(chatHeader);
        chatContainer.appendChild(messagesContainer);
        chatContainer.appendChild(inputArea);
        
        document.body.appendChild(chatContainer);
        document.body.appendChild(launcher);
        
        // Set up chat functionality
        setupChatFunctionality();
    }
    
    // Chat functionality
    function setupChatFunctionality() {
        const chatMessages = document.getElementById('chat-messages');
        const chatInput = document.getElementById('chat-input');
        const sendBtn = document.getElementById('send-btn');
        
        let sessionId = config.customerId + '-' + Date.now();
        let conversationContext = [];
        
        function addMessage(content, isUser = false) {
            const messageDiv = document.createElement('div');
            messageDiv.style.cssText = `
                max-width: 85%;
                word-wrap: break-word;
                line-height: 1.4;
                ${isUser ? 
                    `background: linear-gradient(135deg, ${config.primaryColor}, ${config.accentColor}); color: white; margin-left: auto; align-self: flex-end; padding: 12px 16px; border-radius: 18px 18px 6px 18px;` : 
                    'background: white; color: #333; margin-right: auto; align-self: flex-start; padding: 16px; border-radius: 6px 18px 18px 18px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);'
                }
            `;
            
            if (!isUser) {
                messageDiv.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                        <span style="font-size: 16px;">${config.icon}</span>
                        <strong style="color: ${config.primaryColor}; font-size: 12px;">${config.businessName}</strong>
                    </div>
                    <div>${content}</div>
                `;
            } else {
                messageDiv.innerHTML = content;
            }
            
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        function showTypingIndicator() {
            const typingDiv = document.createElement('div');
            typingDiv.id = 'typing-indicator';
            typingDiv.style.cssText = `
                background: white; 
                padding: 16px; 
                border-radius: 6px 18px 18px 18px; 
                margin-right: auto; 
                box-shadow: 0 2px 8px rgba(0,0,0,0.08);
                max-width: 85%;
            `;
            typingDiv.innerHTML = `
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-size: 16px;">${config.icon}</span>
                    <strong style="color: ${config.primaryColor}; font-size: 12px;">${config.businessName}</strong>
                </div>
                <div style="margin-top: 8px; display: flex; align-items: center; gap: 8px; color: #666;">
                    <div style="display: flex; gap: 4px;">
                        <div style="width: 8px; height: 8px; background: ${config.accentColor}; border-radius: 50%; animation: typing-bounce 1.4s infinite ease-in-out both; animation-delay: 0s;"></div>
                        <div style="width: 8px; height: 8px; background: ${config.accentColor}; border-radius: 50%; animation: typing-bounce 1.4s infinite ease-in-out both; animation-delay: 0.16s;"></div>
                        <div style="width: 8px; height: 8px; background: ${config.accentColor}; border-radius: 50%; animation: typing-bounce 1.4s infinite ease-in-out both; animation-delay: 0.32s;"></div>
                    </div>
                    <span style="font-size: 12px;">Typing...</span>
                </div>
            `;
            
            chatMessages.appendChild(typingDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            return typingDiv;
        }
        
        async function sendMessage(message) {
            if (!message.trim()) return;
            
            // Add user message
            addMessage(message, true);
            conversationContext.push({role: 'user', content: message});
            chatInput.value = '';
            
            // Show typing indicator
            const typingIndicator = showTypingIndicator();
            
            try {
                // Send to webhook
                const response = await fetch(config.webhookUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        chatInput: message,
                        sessionId: sessionId,
                        context: conversationContext,
                        customerId: config.customerId,
                        businessName: config.businessName
                    })
                });
                
                const data = await response.json();
                typingIndicator.remove();
                
                const aiResponse = data.output || data.response || generateBackupResponse(message);
                addMessage(aiResponse);
                conversationContext.push({role: 'assistant', content: aiResponse});
                
            } catch (error) {
                console.error('Chat error:', error);
                typingIndicator.remove();
                
                const backupResponse = generateBackupResponse(message);
                addMessage(backupResponse);
            }
        }
        
        function generateBackupResponse(message) {
            const msg = message.toLowerCase();
            
            // Industry-specific responses
            if (config.industry === 'gutter') {
                if (msg.includes('quote') || msg.includes('price') || msg.includes('cost')) {
                    return `I'd love to give you a quote! Our gutter guard installation typically ranges from $8-15 per linear foot. <strong>Call ${config.phone} now</strong> for an exact quote and free inspection!`;
                } else if (msg.includes('appointment') || msg.includes('schedule')) {
                    return `Perfect! We offer free inspections Monday-Friday 8AM-6PM. <strong>Call ${config.phone}</strong> to schedule. We typically can visit within 24-48 hours!`;
                } else if (msg.includes('clog') || msg.includes('leaf') || msg.includes('clean')) {
                    return `Tired of clogged gutters? Our micro-mesh gutter guards solve that forever! <strong>Call ${config.phone}</strong> for a free consultation!`;
                }
            }
            
            // General business responses
            if (msg.includes('quote') || msg.includes('price') || msg.includes('estimate')) {
                return `I'd be happy to help you get a quote! <strong>Call ${config.phone}</strong> for personalized pricing and a free consultation.`;
            } else if (msg.includes('hours') || msg.includes('schedule') || msg.includes('appointment')) {
                return `We'd love to schedule a time to help you! <strong>Call ${config.phone}</strong> to book your appointment.`;
            } else if (msg.includes('location') || msg.includes('service area')) {
                return `We serve the local area and would be happy to help you! <strong>Call ${config.phone}</strong> to confirm we service your location.`;
            } else {
                return `Thanks for your message! I'm having a brief connection issue, but our team is standing by. <strong>Call ${config.phone}</strong> for immediate assistance!`;
            }
        }
        
        // Event listeners
        sendBtn.addEventListener('click', () => sendMessage(chatInput.value));
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage(chatInput.value);
            }
        });
        
        // Track widget load
        console.log(`✅ Universal Chat Widget loaded for: ${config.businessName}`);
        console.log(`📞 Phone: ${config.phone}`);
        console.log(`🌐 Customer ID: ${config.customerId}`);
    }
    
    // Initialize
    function initialize() {
        removeExistingChats();
        createUniversalChatWidget();
    }
    
    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
    
})();