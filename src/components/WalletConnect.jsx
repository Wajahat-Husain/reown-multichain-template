import React, { useState, useCallback } from 'react';
import { useWallet } from '@hooks/useWallet';
import { useMessageSigning } from '@hooks/useMessageSigning';
import { formatDate } from '@utils';
import { APP_CONFIG, ERROR_MESSAGES, SUCCESS_MESSAGES } from '@constants';
import LoadingSpinner from './LoadingSpinner';
import toast from 'react-hot-toast';

const WalletConnect = () => {
  const [signMessage, setSignMessage] = useState('');
  const [showSignModal, setShowSignModal] = useState(false);

  // Custom hooks
  const {
    isConnected,
    address,
    formattedAddress,
    balance,
    formattedBalance,
    symbol,
    networkInfo,
    walletInfo,
    isLoading,
    error,
    lastUpdated,
    connect,
    disconnect,
    refreshBalance,
    copyAddress,
    switchNetwork,
    lastConnectionInfo,
  } = useWallet();

  const {
    signMessage: signMessageFn,
    clearSignature,
    isSigning,
    signature,
  } = useMessageSigning();

  // Handle wallet connection
  const handleConnect = useCallback(async () => {
    try {
      await connect();
      toast.success(SUCCESS_MESSAGES.WALLET_CONNECTED);
    } catch (error) {
      toast.error(error || ERROR_MESSAGES.WALLET_CONNECTION_FAILED);
    }
  }, [connect]);

  // Handle wallet disconnection
  const handleDisconnect = useCallback(async () => {
    try {
      await disconnect();
      toast.success(SUCCESS_MESSAGES.WALLET_DISCONNECTED);
    } catch (error) {
      toast.error(error || ERROR_MESSAGES.DISCONNECT_FAILED);
    }
  }, [disconnect]);

  // Handle balance refresh
  const handleRefreshBalance = useCallback(async () => {
    try {
      await refreshBalance();
      toast.success(SUCCESS_MESSAGES.BALANCE_UPDATED);
    } catch (error) {
      toast.error(error || ERROR_MESSAGES.BALANCE_FETCH_FAILED);
    }
  }, [refreshBalance]);

  // Handle address copying
  const handleCopyAddress = useCallback(async () => {
    const result = await copyAddress();
    if (result?.success) {
      toast.success(result.message);
    } else {
      toast.error(result?.message || 'Failed to copy address');
    }
  }, [copyAddress]);

  // Handle network switching
  const handleNetworkSwitch = useCallback(async () => {
    try {
      await switchNetwork();
    } catch (error) {
      toast.error(error || ERROR_MESSAGES.NETWORK_SWITCH_FAILED);
    }
  }, [switchNetwork]);

  // Handle message signing
  const handleSignMessage = useCallback(async () => {
    if (!signMessage.trim()) {
      toast.error('Please enter a message to sign');
      return;
    }

    try {
      const result = await signMessageFn(signMessage, address);
      if (result) {
        toast.success(SUCCESS_MESSAGES.MESSAGE_SIGNED);
        setShowSignModal(false);
        setSignMessage('');
      }
    } catch (error) {
      toast.error(error || ERROR_MESSAGES.MESSAGE_SIGN_FAILED);
    }
  }, [signMessageFn, signMessage, address]);

  // Handle quick sign message
  const handleQuickSign = useCallback(() => {
    setSignMessage('Hello from Reown Multi-Chain Template!');
    setShowSignModal(true);
  }, []);

  // Render wallet information
  const renderWalletInfo = () => {
    if (!isConnected || !address) return null;

    return (
      <div className='wallet-container'>
        {/* Connection Status */}
        <div className='wallet-section'>
          <h3>
            <span>🔐</span>
            Wallet Status
          </h3>
          <div className='status-indicator connected'>
            <div className='status-dot connected'></div>
            <span>Connected</span>
          </div>
          {lastUpdated && (
            <p className='text-sm text-gray-500 mt-2'>
              Last updated: {formatDate(lastUpdated)}
            </p>
          )}
        </div>

        {/* Wallet Address */}
        <div className='wallet-section'>
          <h3>
            <span>📍</span>
            Wallet Address
          </h3>
          <div className='wallet-address-container'>
            <code>{formattedAddress}</code>
            <button
              onClick={handleCopyAddress}
              className='btn-secondary btn-sm'
              disabled={isLoading}
              aria-label='Copy wallet address'
            >
              📋 Copy
            </button>
          </div>
        </div>

        {/* Balance */}
        <div className='wallet-section'>
          <h3>
            <span>💰</span>
            Balance
          </h3>
          <div className='wallet-balance-container'>
            <span>
              {formattedBalance} {symbol}
            </span>
            <button
              onClick={handleRefreshBalance}
              disabled={isLoading}
              className='btn-secondary btn-sm'
              aria-label='Refresh balance'
            >
              {isLoading ? (
                <LoadingSpinner size='small' showText={false} />
              ) : (
                '🔄 Refresh'
              )}
            </button>
          </div>
        </div>

        {/* Network Information */}
        <div className='wallet-section'>
          <h3>
            <span>{networkInfo.icon}</span>
            Network
          </h3>
          <div className='network-badge'>
            <span>{networkInfo.name}</span>
            <span>
              {networkInfo.isSolana
                ? 'SOL'
                : networkInfo.isEvm
                  ? 'EVM'
                  : 'Unknown'}
            </span>
          </div>
        </div>

        {/* User Information */}
        {walletInfo && (
          <div className='wallet-section'>
            <h3>
              <span>👤</span>
              User Information
            </h3>
            <div className='user-info-grid'>
              <div className='user-info-card'>
                <strong>Name</strong>
                <p>{walletInfo?.name || 'N/A'}</p>
              </div>
              <div className='user-info-card'>
                <strong>Identifier</strong>
                <p>{walletInfo?.identifier || 'N/A'}</p>
              </div>
              <div className='user-info-card'>
                <strong>Type</strong>
                <p>{walletInfo?.type || 'N/A'}</p>
              </div>
              <div className='user-info-card'>
                <strong>Social</strong>
                <p>{walletInfo?.social || 'N/A'}</p>
              </div>
            </div>
          </div>
        )}

        {/* Last Connection Info */}
        {lastConnectionInfo && (
          <div className='wallet-section'>
            <h3>
              <span>📅</span>
              Last Connection
            </h3>
            <div className='user-info-grid'>
              <div className='user-info-card'>
                <strong>Network</strong>
                <p>{lastConnectionInfo.network}</p>
              </div>
              <div className='user-info-card'>
                <strong>Date</strong>
                <p>{formatDate(lastConnectionInfo.timestamp)}</p>
              </div>
            </div>
          </div>
        )}

        {/* Wallet Actions */}
        <div className='wallet-actions'>
          <button
            onClick={handleConnect}
            className='btn-primary'
            aria-label='Open wallet connection'
          >
            🔗 Connection
          </button>

          <button
            onClick={handleQuickSign}
            className='btn-success'
            disabled={isSigning}
            aria-label='Sign a message'
          >
            {isSigning ? (
              <LoadingSpinner size='small' showText={false} />
            ) : (
              '✍️ Sign Message'
            )}
          </button>

          <button
            onClick={handleNetworkSwitch}
            className='btn-warning'
            aria-label='Switch network'
          >
            🌐 Switch Network
          </button>

          <button
            onClick={handleDisconnect}
            className='btn-error'
            aria-label='Disconnect wallet'
          >
            🚪 Disconnect
          </button>
        </div>
      </div>
    );
  };

  // Render connection button
  const renderConnectButton = () => {
    if (isConnected) return null;

    return (
      <div className='connect-container'>
        <div className='wallet-section'>
          <h3>
            <span>🔌</span>
            Connect Your Wallet
          </h3>
          <p className='text-gray-400 mb-6'>
            Connect your Solana or EVM wallet to get started with the{' '}
            {APP_CONFIG.NAME} experience.
          </p>
          <button
            onClick={handleConnect}
            disabled={isLoading}
            className='connect-button'
            aria-label='Connect wallet'
          >
            {isLoading ? (
              <LoadingSpinner size='small' text='Connecting...' />
            ) : (
              '🔗 Connect Wallet'
            )}
          </button>
        </div>
      </div>
    );
  };

  // Render sign message modal
  const renderSignModal = () => {
    if (!showSignModal) return null;

    return (
      <div className='modal-overlay' onClick={() => setShowSignModal(false)}>
        <div className='modal-content' onClick={e => e.stopPropagation()}>
          <h3>✍️ Sign Message</h3>

          <div className='wallet-section'>
            <label className='block text-gray-400 mb-2'>Message to Sign:</label>
            <textarea
              value={signMessage}
              onChange={e => setSignMessage(e.target.value)}
              className='modal-textarea'
              rows={3}
              placeholder='Enter your message here...'
              disabled={isSigning}
            />
          </div>

          {signature && (
            <div className='wallet-section'>
              <h4>Signature:</h4>
              <code className='block bg-gray-800 p-3 rounded text-sm break-all'>
                {signature}
              </code>
            </div>
          )}

          <div className='modal-actions'>
            <button
              onClick={() => {
                setShowSignModal(false);
                setSignMessage('');
                clearSignature();
              }}
              className='btn-secondary'
              disabled={isSigning}
            >
              ❌ Cancel
            </button>

            <button
              onClick={handleSignMessage}
              disabled={isSigning || !signMessage.trim()}
              className='btn-success'
            >
              {isSigning ? (
                <LoadingSpinner size='small' text='Signing...' />
              ) : (
                '✍️ Sign Message'
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Render error state
  const renderError = () => {
    if (!error) return null;

    return (
      <div className='error-display'>
        <strong>⚠️ Error:</strong> {error}
      </div>
    );
  };

  return (
    <div className='app-container'>
      <div className='app-content'>
        {/* Header */}
        <div className='app-header'>
          <h1 className='app-title'>{APP_CONFIG.NAME}</h1>
          <p className='app-subtitle'>{APP_CONFIG.DESCRIPTION}</p>
        </div>

        {/* Main Content */}
        <div>
          {renderError()}
          {renderWalletInfo()}
          {renderConnectButton()}
        </div>

        {/* Sign Modal */}
        {renderSignModal()}
      </div>
    </div>
  );
};

export default WalletConnect;
