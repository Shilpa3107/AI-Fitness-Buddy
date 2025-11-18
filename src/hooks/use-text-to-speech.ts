'use client';

import { useState, useCallback, useEffect } from 'react';

export const useTextToSpeech = () => {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [speechSynthesis, setSpeechSynthesis] = useState<SpeechSynthesis | null>(null);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.speechSynthesis) {
            setSpeechSynthesis(window.speechSynthesis);
        }
    }, []);

    const speak = useCallback((text: string) => {
        if (!speechSynthesis) {
            console.error('Text-to-speech not supported or not yet initialized.');
            return;
        }

        if (speechSynthesis.speaking) {
            speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = (e) => {
            console.error('Speech synthesis error', e);
            setIsSpeaking(false);
        };
        
        speechSynthesis.speak(utterance);
    }, [speechSynthesis]);

    const stop = useCallback(() => {
        if (speechSynthesis) {
            speechSynthesis.cancel();
            setIsSpeaking(false);
        }
    }, [speechSynthesis]);

    useEffect(() => {
        const synth = speechSynthesis;
        return () => {
            if (synth) {
                synth.cancel();
            }
        }
    }, [speechSynthesis]);

    return { speak, stop, isSpeaking };
};
