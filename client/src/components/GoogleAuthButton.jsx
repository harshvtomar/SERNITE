import React, { useEffect, useRef, useState } from 'react';

const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();
const GSI_SCRIPT_SRC = 'https://accounts.google.com/gsi/client';

export default function GoogleAuthButton({ onCredential, onError, text = 'continue_with' }) {
  const btnRef = useRef(null);
  const onCredentialRef = useRef(onCredential);
  const onErrorRef = useRef(onError);
  const [ready, setReady] = useState(false);

  onCredentialRef.current = onCredential;
  onErrorRef.current = onError;

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return undefined;

    let cancelled = false;
    let attachedScript = null;

    const renderButton = () => {
      if (cancelled || !window.google?.accounts?.id || !btnRef.current) return;
      try {
        btnRef.current.innerHTML = '';
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response) => {
            if (response?.credential) {
              onCredentialRef.current?.(response.credential);
            } else {
              onErrorRef.current?.('Google sign-in did not return a valid credential.');
            }
          },
        });
        window.google.accounts.id.renderButton(btnRef.current, {
          theme: 'outline',
          size: 'large',
          width: Math.min(btnRef.current.offsetWidth || 360, 400),
          text,
          shape: 'rectangular',
          logo_alignment: 'left',
        });
        setReady(true);
      } catch (_err) {
        onErrorRef.current?.('Google Sign-In could not be initialized for this origin.');
      }
    };

    const existing = document.querySelector(`script[src="${GSI_SCRIPT_SRC}"]`);
    if (existing) {
      if (window.google?.accounts?.id) {
        renderButton();
      } else {
        attachedScript = existing;
        existing.addEventListener('load', renderButton);
      }
    } else {
      const script = document.createElement('script');
      script.src = GSI_SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = renderButton;
      script.onerror = () => {
        if (!cancelled) {
          onErrorRef.current?.('Unable to load Google Sign-In script.');
        }
      };
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
      if (attachedScript) {
        attachedScript.removeEventListener('load', renderButton);
      }
    };
  }, [text]);

  if (!GOOGLE_CLIENT_ID) {
    return null;
  }

  return (
    <div style={{ marginTop: '1.15rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '1rem',
          color: '#64748b',
          fontSize: '0.82rem',
        }}
      >
        <span style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
        <span>or</span>
        <span style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
      </div>
      <div
        ref={btnRef}
        style={{
          display: 'flex',
          justifyContent: 'center',
          minHeight: ready ? '44px' : '40px',
          width: '100%',
        }}
      />
    </div>
  );
}
