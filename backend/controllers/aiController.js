const { InferenceClient } = require('@huggingface/inference');

// @desc    AI assistant chat using Hugging Face Inference API
// @route   POST /api/ai/chat
// @access  Public
exports.chatWithAssistant = async (req, res) => {
    try {
        const token = process.env.HF_API_TOKEN;
        const model = process.env.HF_MODEL || 'meta-llama/Llama-3.1-8B-Instruct';
        const provider = process.env.HF_PROVIDER || 'auto';
        const { message } = req.body || {};

        if (!message || typeof message !== 'string' || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Message is required'
            });
        }

        if (!token) {
            return res.status(200).json({
                success: true,
                source: 'fallback',
                text: null,
                message: 'HF_API_TOKEN is not configured'
            });
        }

        const hf = new InferenceClient(token);
        const fallbackModels = [
            model,
            'meta-llama/Llama-3.1-8B-Instruct',
            'meta-llama/Llama-3.2-3B-Instruct',
            'openai/gpt-oss-20b'
        ];

        const modelsToTry = [...new Set(fallbackModels.filter(Boolean))];

        let generated = '';
        let usedModel = model;
        let lastError = '';

        for (const currentModel of modelsToTry) {
            try {
                const chatData = await hf.chatCompletion({
                    model: currentModel,
                    provider,
                    messages: [
                        { role: 'system', content: 'You are DNA Youth Club website assistant. Keep responses concise, friendly, and navigation-focused.' },
                        { role: 'user', content: message.trim() }
                    ],
                    temperature: 0.6,
                    max_tokens: 120
                });

                generated = chatData?.choices?.[0]?.message?.content || '';
                if (generated.trim()) {
                    usedModel = currentModel;
                    break;
                }
            } catch (error) {
                const apiMsg = error?.httpResponse?.body?.error?.message || error?.message || 'Unknown model error';
                lastError = String(apiMsg);

                // Stop retrying other models if the token/account is out of inference credits or unauthorized.
                const status = error?.httpResponse?.status;
                if (status === 401 || status === 402 || /pre-paid credits|subscribe to PRO/i.test(lastError)) {
                    break;
                }
            }
        }

        if (!generated.trim()) {
            return res.status(200).json({
                success: true,
                source: 'fallback',
                text: null,
                message: 'HF returned empty response',
                details: lastError.slice(0, 240)
            });
        }

        return res.status(200).json({
            success: true,
            source: 'huggingface',
            model: usedModel,
            text: generated.trim()
        });
    } catch (error) {
        return res.status(200).json({
            success: true,
            source: 'fallback',
            text: null,
            message: 'HF request failed',
            details: String(error?.message || '').slice(0, 240)
        });
    }
};
