import React, { useState, useEffect, useRef, useCallback } from 'react';
import { chatAPI, aiAPI } from '../api/apiClient';
import { useAuth } from '../context/AuthContext';
import { useVoice } from '../hooks/useVoice';
import { useTTS } from '../hooks/useTTS';
import Navbar from '../components/Navbar';
import ChatBubble from '../components/ChatBubble';
import FollowUpChips from '../components/FollowUpChips';
import EmergencyBanner from '../components/EmergencyBanner';
import TypingIndicator from '../components/TypingIndicator';
import VoiceButton from '../components/VoiceButton';
import './ChatPage.css';

export default function ChatPage() {
  const { user, language } = useAuth();

  // Chat state
  const [messages,         setMessages]         = useState([]);
  const [inputText,        setInputText]         = useState('');
  const [isTyping,         setIsTyping]          = useState(false); // AI typing indicator
  const [followupQuestions, setFollowupQuestions] = useState([]);
  const [emergency,        setEmergency]         = useState(null); // { warning: string }
  const [loadingHistory,   setLoadingHistory]    = useState(true);
  const [error,            setError]             = useState('');
  const [speakingId,       setSpeakingId]        = useState(null); // ID of bubble being spoken

  // Hooks
  const voice = useVoice();
  const tts   = useTTS();

  const messagesEndRef = useRef(null);
  const inputRef       = useRef(null);

  // ===== Load history on mount =====
  useEffect(() => {
    async function loadHistory() {
      try {
        const history = await chatAPI.getHistory();
        if (history && Array.isArray(history)) {
          // Convert backend records into local message format
          const msgs = [];
          history.forEach((record) => {
            msgs.push({ id: `${record.id}-user`, role: 'user', text: record.message, timestamp: record.timestamp });
            msgs.push({
              id:                `${record.id}-ai`,
              role:              'ai',
              text:              record.aiResponse,
              timestamp:         record.timestamp,
              emergencyDetected: record.emergencyDetected,
              emergencyWarning:  record.emergencyWarning,
            });
          });
          setMessages(msgs);
        }
      } catch (err) {
        setError('Could not load chat history. Start a new conversation below.');
      } finally {
        setLoadingHistory(false);
      }
    }
    loadHistory();
  }, []);

  // Auto-scroll to bottom whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Auto-fill input when voice transcript updates
  useEffect(() => {
    if (voice.transcript) {
      setInputText(voice.transcript);
      voice.clearTranscript();
    }
  }, [voice]);

  // ===== Send a message =====
  const sendMessage = useCallback(async (text) => {
    const trimmed = text?.trim();
    if (!trimmed || isTyping) return;

    setInputText('');
    setFollowupQuestions([]);
    setError('');

    // 1. Optimistic user bubble
    const tempId = `temp-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: tempId, role: 'user', text: trimmed, timestamp: new Date().toISOString() },
    ]);

    // 2. Show typing indicator
    setIsTyping(true);

    try {
      // 3. Call backend
      const data = await chatAPI.sendMessage(trimmed);

      // 4. Add AI response bubble
      const aiMsg = {
        id:                `${data.id}-ai`,
        role:              'ai',
        text:              data.aiResponse,
        timestamp:         data.timestamp,
        emergencyDetected: data.emergencyDetected,
        emergencyWarning:  data.emergencyWarning,
      };
      setMessages((prev) => [...prev, aiMsg]);

      // 5. Emergency handling
      if (data.emergencyDetected && data.emergencyWarning) {
        setEmergency({ warning: data.emergencyWarning });
      }

      // 6. Auto-play TTS
      tts.speak(data.aiResponse, language);
      setSpeakingId(`${data.id}-ai`);

      // 7. Get follow-up questions in background
      try {
        const fu = await aiAPI.getFollowup(trimmed, language);
        if (fu?.followupQuestions?.length > 0) {
          setFollowupQuestions(fu.followupQuestions);
        }
      } catch {
        // Follow-up questions are non-critical, silently ignore
      }

    } catch (err) {
      setError('Could not reach AI Doctor. Please check your connection.');
      // Remove optimistic bubble on failure
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
    } finally {
      setIsTyping(false);
      inputRef.current?.focus();
    }
  }, [isTyping, language, tts]);

  // ===== Form submit =====
  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(inputText);
  }

  // ===== Voice input =====
  function handleVoiceStart() {
    voice.startListening(language, (transcript) => {
      // Auto-send after voice recognition completes
      sendMessage(transcript);
    });
  }

  // ===== TTS for a specific bubble =====
  function handleSpeak(msg) {
    if (speakingId === msg.id && tts.isSpeaking) {
      tts.stop();
      setSpeakingId(null);
    } else {
      tts.speak(msg.text, language);
      setSpeakingId(msg.id);
    }
  }

  // TTS ends → clear speakingId
  useEffect(() => {
    if (!tts.isSpeaking) setSpeakingId(null);
  }, [tts.isSpeaking]);

  // ===== Chip selected =====
  function handleChipSelect(question) {
    setInputText(question);
    setFollowupQuestions([]);
    inputRef.current?.focus();
  }

  // ===== Key down: Enter sends, Shift+Enter newline =====
  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputText);
    }
  }

  // Welcome message for empty state
  const showWelcome = !loadingHistory && messages.length === 0;

  return (
    <div className="chat-page">
      <Navbar />

      {/* Emergency banner */}
      {emergency && (
        <EmergencyBanner
          warning={emergency.warning}
          onDismiss={() => setEmergency(null)}
        />
      )}

      {/* Main chat area */}
      <main className="chat-main">

        {/* Messages container */}
        <div className="chat-messages" id="chat-messages-container">

          {/* Loading history */}
          {loadingHistory && (
            <div className="chat-center-msg">
              <div className="spinner" />
              <p>Loading your conversations…</p>
            </div>
          )}

          {/* Error */}
          {error && !loadingHistory && (
            <div className="alert alert-error animate-fadeIn chat-error">
              ⚠️ {error}
            </div>
          )}

          {/* Welcome state */}
          {showWelcome && (
            <div className="chat-welcome animate-fadeInUp">
              <div className="welcome-icon">🏥</div>
              <h2>Hello{user?.name ? `, ${user.name.split(' ')[0]}` : ''}!</h2>
              <p>I'm your AI wellness assistant. Tell me how you're feeling today — you can type or speak in your language.</p>
              <div className="welcome-suggestions">
                {[
                  'मुझे सिरदर्द हो रहा है',
                  'I feel tired and weak',
                  'I have a cough and sore throat',
                  'मुझे नींद नहीं आती',
                ].map((s, i) => (
                  <button
                    key={i}
                    className="welcome-chip"
                    onClick={() => sendMessage(s)}
                    id={`welcome-suggestion-${i}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Render message bubbles */}
          {!loadingHistory && messages.map((msg) => (
            <ChatBubble
              key={msg.id}
              role={msg.role}
              text={msg.text}
              timestamp={msg.timestamp}
              emergency={msg.emergencyDetected}
              isSpeaking={speakingId === msg.id && tts.isSpeaking}
              onSpeak={() => handleSpeak(msg)}
            />
          ))}

          {/* AI typing indicator */}
          {isTyping && <TypingIndicator />}

          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>

        {/* Follow-up chips */}
        <FollowUpChips
          questions={followupQuestions}
          onSelect={handleChipSelect}
        />

        {/* Voice error */}
        {voice.error && (
          <div className="alert alert-error chat-voice-error animate-fadeIn">
            🎤 {voice.error}
          </div>
        )}

        {/* Input bar */}
        <form className="chat-input-bar" onSubmit={handleSubmit} id="chat-input-form">
          <VoiceButton
            isListening={voice.isListening}
            isSupported={voice.isSupported}
            onStart={handleVoiceStart}
            onStop={voice.stopListening}
          />

          <div className="chat-input-wrap">
            {voice.isListening && (
              <div className="voice-listening-indicator animate-fadeIn">
                🎤 Listening… speak now
              </div>
            )}
            <textarea
              ref={inputRef}
              className="chat-textarea"
              placeholder="Type your symptoms or use the microphone…"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              disabled={voice.isListening || isTyping}
              id="chat-input"
              aria-label="Type your message"
            />
          </div>

          <button
            type="submit"
            className="chat-send-btn"
            disabled={!inputText.trim() || isTyping || voice.isListening}
            id="chat-send-btn"
            aria-label="Send message"
          >
            {isTyping ? <div className="spinner" style={{ width: 18, height: 18 }} /> : '➤'}
          </button>
        </form>
      </main>
    </div>
  );
}
