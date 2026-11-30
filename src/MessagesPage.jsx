
import React, { useEffect, useRef } from 'react';
import {
  MessageCircle,
  Send,
  UserRound,
  Clock3,
  Check,
  CheckCheck
} from 'lucide-react';

import corporateMaleAvatar from './avatar/corporate-male.png';
import corporateFemaleAvatar from './avatar/corporate-female.png';
import casualMaleAvatar from './avatar/casual-male.png';
import casualFemaleAvatar from './avatar/casual-female.png';

const avatarImages = {
  'corporate-male': corporateMaleAvatar,
  'corporate-female': corporateFemaleAvatar,
  'casual-male': casualMaleAvatar,
  'casual-female': casualFemaleAvatar
};

function BuddyAvatar({ profile, size = 42 }) {
  const image = avatarImages[profile?.avatar_id];

  return (
    <div
      style={{
        width: size,
        height: size,
        minWidth: size,
        borderRadius: '50%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#eee8ff',
        color: '#6845b5',
        fontWeight: 700
      }}
    >
      {image ? (
        <img
          src={image}
          alt={profile?.display_name || 'Reading buddy'}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
      ) : (
        profile?.display_name?.charAt(0)?.toUpperCase() || <UserRound size={20} />
      )}
    </div>
  );
}

export default function MessagesPage({
  buddy,
  buddies = [],
  selectedBuddyId,
  onSelectBuddy,
  userId,
  messages = [],
  loading,
  sending,
  messageText,
  setMessageText,
  onSend,
  onConnect
}) {
  const messagesEndRef = useRef(null);
  const selectedBuddy =
    buddies.find(item => item.profile?.id === selectedBuddyId)?.profile ||
    buddy;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!buddies.length && !selectedBuddy) {
    return (
      <div className="messages-empty">
        <MessageCircle size={42} />
        <h2>No reading buddies yet</h2>
        <p>Connect with other readers to start a conversation.</p>
        <button type="button" onClick={onConnect}>
          Find a reading buddy
        </button>
      </div>
    );
  }

  return (
    <div
      className="messages-layout"
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(190px, 260px) minmax(0, 1fr)',
        gap: 16,
        height: '100%',
        minHeight: 450
      }}
    >
      <aside
        className="messages-buddy-list"
        style={{
          border: '1px solid var(--border-color, #e8e5ee)',
          borderRadius: 16,
          padding: 14,
          overflowY: 'auto'
        }}
      >
        <h3 style={{ margin: '4px 0 14px' }}>Your buddies</h3>

        {buddies.map(item => {
          const profile = item.profile;
          if (!profile) return null;

          const isSelected = profile.id === selectedBuddyId;

          return (
            <button
              key={profile.id}
              type="button"
              onClick={() => onSelectBuddy?.(profile.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                width: '100%',
                padding: 10,
                marginBottom: 8,
                border: 'none',
                borderRadius: 12,
                cursor: 'pointer',
                textAlign: 'left',
                background: isSelected
                  ? 'var(--accent-soft, #eee8ff)'
                  : 'transparent',
                color: 'inherit'
              }}
            >
              <BuddyAvatar profile={profile} size={38} />
              <span style={{ minWidth: 0 }}>
                <strong
                  style={{
                    display: 'block',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {profile.display_name || 'Reader'}
                </strong>
                <small>Reading buddy</small>
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onConnect}
          style={{
            width: '100%',
            padding: 10,
            border: '1px dashed var(--border-color, #ccc)',
            borderRadius: 10,
            background: 'transparent',
            cursor: 'pointer',
            color: 'inherit'
          }}
        >
          + Find more buddies
        </button>
      </aside>

      <section
        className="messages-conversation"
        style={{
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          border: '1px solid var(--border-color, #e8e5ee)',
          borderRadius: 16,
          overflow: 'hidden'
        }}
      >
        {selectedBuddy ? (
          <>
            <header
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: 14,
                borderBottom: '1px solid var(--border-color, #e8e5ee)'
              }}
            >
              <BuddyAvatar profile={selectedBuddy} />
              <div>
                <strong>{selectedBuddy.display_name || 'Reader'}</strong>
                <small style={{ display: 'block' }}>Reading buddy</small>
              </div>
            </header>

            <div
              className="messages-list"
              style={{
                flex: 1,
                minHeight: 250,
                overflowY: 'auto',
                padding: 16
              }}
            >
              {loading ? (
                <p>Loading conversation...</p>
              ) : messages.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 30 }}>
                  <MessageCircle size={30} />
                  <p>No messages yet. Start the conversation!</p>
                </div>
              ) : (
                messages.map(message => {
                  const isMine = message.sender_id === userId;

                  return (
                    <div
                      key={message.id}
                      style={{
                        display: 'flex',
                        justifyContent: isMine ? 'flex-end' : 'flex-start',
                        marginBottom: 12
                      }}
                    >
                      <div
                        style={{
                          maxWidth: '75%',
                          padding: '10px 13px',
                          borderRadius: 14,
                          background: isMine
                            ? 'var(--accent, #7651c8)'
                            : 'var(--surface-secondary, #f1eff5)',
                          color: isMine ? '#fff' : 'inherit',
                          overflowWrap: 'anywhere'
                        }}
                      >
                        <p style={{ margin: 0 }}>{message.body}</p>
                        <small
                          style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            alignItems: 'center',
                            gap: 4,
                            marginTop: 5,
                            opacity: 0.75
                          }}
                        >
                          <Clock3 size={11} />
                          {message.created_at
                            ? new Date(message.created_at).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit'
                              })
                            : ''}
                          {isMine &&
                            (message.read_at ? (
                              <CheckCheck size={13} />
                            ) : (
                              <Check size={13} />
                            ))}
                        </small>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={event => {
                event.preventDefault();
                onSend();
              }}
              style={{
                display: 'flex',
                gap: 10,
                padding: 14,
                borderTop: '1px solid var(--border-color, #e8e5ee)'
              }}
            >
              <input
                type="text"
                value={messageText}
                onChange={event => setMessageText(event.target.value)}
                placeholder="Write a message..."
                disabled={sending}
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: 12,
                  borderRadius: 10,
                  border: '1px solid var(--border-color, #ddd)'
                }}
              />
              <button
                type="submit"
                disabled={sending || !messageText.trim()}
                aria-label="Send message"
                style={{
                  border: 'none',
                  borderRadius: 10,
                  padding: '0 16px',
                  cursor: 'pointer'
                }}
              >
                <Send size={18} />
              </button>
            </form>
          </>
        ) : (
          <div style={{ margin: 'auto', textAlign: 'center', padding: 24 }}>
            <MessageCircle size={36} />
            <p>Select a buddy to view your conversation.</p>
          </div>
        )}
      </section>
    </div>
  );
}
