import React, { useEffect, useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { initializeAppKit } from '@config/appkit';
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from '@components/ErrorBoundary';
import LoadingSpinner from '@components/LoadingSpinner';
import Home from '@pages/Home';
import { APP_CONFIG, UI_CONFIG } from '@constants';
import './App.css';

function App() {
  const [isAppKitInitialized, setIsAppKitInitialized] = useState(false);
  const [initializationError, setInitializationError] = useState(null);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await initializeAppKit();
        setIsAppKitInitialized(true);
        console.log('✅ AppKit initialized successfully');
      } catch (error) {
        console.error('❌ Failed to initialize AppKit:', error);
        setInitializationError(error.message);
      }
    };

    initializeApp();
  }, []);

  // Render initialization error
  if (initializationError) {
    return (
      <>
        <Helmet>
          <title>Initialization Error - {APP_CONFIG.NAME}</title>
          <meta
            name='description'
            content='Failed to initialize the wallet application'
          />
        </Helmet>

        <div className='error-container'>
          <div className='error-content'>
            <h2 className='error-title'>Initialization Error</h2>
            <p className='error-message'>
              Failed to initialize the wallet application.
            </p>
            <p className='error-pre'>{initializationError}</p>
            <button
              onClick={() => window.location.reload()}
              className='retry-button'
            >
              Retry
            </button>
          </div>
        </div>
      </>
    );
  }

  // Render loading state
  if (!isAppKitInitialized) {
    return (
      <>
        <Helmet>
          <title>Loading - {APP_CONFIG.NAME}</title>
          <meta
            name='description'
            content='Initializing wallet connection...'
          />
        </Helmet>

        <div className='loading-container'>
          <div className='loading-content'>
            <LoadingSpinner
              size='xlarge'
              text='Initializing Wallet'
              variant='primary'
            />
            <h2>Initializing Wallet</h2>
            <p>Please wait while we set up your wallet connection...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{APP_CONFIG.NAME}</title>
        <meta name='description' content={APP_CONFIG.DESCRIPTION} />
        <meta
          name='keywords'
          content='web3, blockchain, multichain, reown, appkit, ethereum, solana, react'
        />
        <meta name='author' content={APP_CONFIG.AUTHOR} />
        <meta name='version' content={APP_CONFIG.VERSION} />

        {/* Open Graph */}
        <meta property='og:title' content={APP_CONFIG.NAME} />
        <meta property='og:description' content={APP_CONFIG.DESCRIPTION} />
        <meta property='og:type' content='website' />
        <meta
          property='og:url'
          content={
            typeof window !== 'undefined'
              ? window.location.origin
              : 'https://reown-multichain-template.vercel.app'
          }
        />

        {/* Twitter */}
        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:title' content={APP_CONFIG.NAME} />
        <meta name='twitter:description' content={APP_CONFIG.DESCRIPTION} />

        {/* PWA */}
        <meta name='theme-color' content='#667eea' />
        <meta name='apple-mobile-web-app-capable' content='yes' />
        <meta name='apple-mobile-web-app-status-bar-style' content='default' />
        <meta name='apple-mobile-web-app-title' content={APP_CONFIG.NAME} />

        {/* Security */}
        <meta httpEquiv='X-Content-Type-Options' content='nosniff' />
        <meta httpEquiv='X-Frame-Options' content='DENY' />
        <meta httpEquiv='X-XSS-Protection' content='1; mode=block' />
        <meta
          httpEquiv='Referrer-Policy'
          content='strict-origin-when-cross-origin'
        />
      </Helmet>

      <ErrorBoundary>
        <Home />
        <Toaster
          position='top-right'
          toastOptions={{
            duration: UI_CONFIG.TOAST_DURATION,
            style: {
              background: '#1f2937',
              color: '#ffffff',
              border: '1px solid #374151',
              borderRadius: '8px',
              fontSize: '14px',
              padding: '12px 16px',
            },
            success: {
              duration: UI_CONFIG.TOAST_SUCCESS_DURATION,
              iconTheme: {
                primary: '#10b981',
                secondary: '#ffffff',
              },
            },
            error: {
              duration: UI_CONFIG.TOAST_ERROR_DURATION,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#ffffff',
              },
            },
          }}
        />
      </ErrorBoundary>
    </>
  );
}

export default App;
