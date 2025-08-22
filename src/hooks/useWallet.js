import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  useAppKitAccount,
  useAppKit,
  useDisconnect,
  useWalletInfo,
  useAppKitProvider,
  useAppKitNetworkCore,
} from '@reown/appkit/react';
import { useAppKitConnection } from '@reown/appkit-adapter-solana/react';
import { PublicKey } from '@solana/web3.js';
import { BrowserProvider } from 'ethers';
import {
  formatBalance,
  formatAddress,
  copyToClipboard,
  handleError,
  retry,
  isUserRejectedError,
  setLocalStorage,
  getLocalStorage,
  removeLocalStorage,
} from '@utils';
import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  STORAGE_KEYS,
  UI_CONFIG,
} from '@constants';

export function useWallet() {
  // AppKit hooks
  const { open } = useAppKit();
  const { disconnect } = useDisconnect();
  const { walletInfo } = useWalletInfo();
  const { caipNetwork, caipNetworkId, chainId } = useAppKitNetworkCore();
  const { address, isConnected } = useAppKitAccount();
  const { connection: solanaConnection } = useAppKitConnection();

  // Local state
  const [balance, setBalance] = useState(null);
  const [symbol, setSymbol] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Providers
  const { walletProvider: evmProvider } = useAppKitProvider('eip155');
  const { walletProvider: solanaProvider } = useAppKitProvider('solana');

  // Computed values
  const isSolana = useMemo(
    () => caipNetworkId?.includes('solana:'),
    [caipNetworkId]
  );
  const isEvm = useMemo(
    () => caipNetworkId?.includes('eip155:'),
    [caipNetworkId]
  );
  const walletProvider = useMemo(
    () => (isEvm ? evmProvider : solanaProvider),
    [isEvm, evmProvider, solanaProvider]
  );

  const networkInfo = useMemo(
    () => ({
      name: caipNetwork?.name || 'Unknown Network',
      chainId: chainId || 'unknown',
      isSolana,
      isEvm,
      icon: isSolana ? '🔗' : isEvm ? '⚡' : '🌐',
    }),
    [caipNetwork, chainId, isSolana, isEvm]
  );

  // Update balance when connected
  useEffect(() => {
    if (isConnected && address && walletProvider) {
      const timer = setTimeout(() => {
        updateBalance();
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isConnected, address, walletProvider, caipNetworkId]);

  // Save connection state to localStorage
  useEffect(() => {
    if (isConnected && address) {
      setLocalStorage(STORAGE_KEYS.LAST_CONNECTED_WALLET, {
        address,
        network: networkInfo.name,
        timestamp: new Date().toISOString(),
      });
    } else if (!isConnected) {
      removeLocalStorage(STORAGE_KEYS.LAST_CONNECTED_WALLET);
    }
  }, [isConnected, address, networkInfo.name]);

  // Update balance function with retry logic
  const updateBalance = useCallback(async () => {
    if (!walletProvider || !address) return;

    try {
      if (isSolana && solanaConnection) {
        const wallet = new PublicKey(address);
        const balance = await retry(
          () => solanaConnection.getBalance(wallet),
          UI_CONFIG.RETRY_ATTEMPTS,
          UI_CONFIG.RETRY_DELAY
        );

        setBalance(balance);
        setSymbol('SOL');
        setLastUpdated(new Date().toISOString());
        setError(null);
      } else if (isEvm && walletProvider) {
        const ethersConnection = new BrowserProvider(walletProvider);
        const balance = await retry(
          () => ethersConnection.getBalance(address),
          UI_CONFIG.RETRY_ATTEMPTS,
          UI_CONFIG.RETRY_DELAY
        );

        setBalance(balance.toString());
        setSymbol(caipNetwork?.nativeCurrency?.symbol || 'ETH');
        setLastUpdated(new Date().toISOString());
        setError(null);
      }
    } catch (error) {
      const handledError = handleError(error, 'Balance update failed');
      setError(handledError.message);
      console.error('Error updating balance:', handledError);
    }
  }, [walletProvider, address, isSolana, isEvm, solanaConnection, caipNetwork]);

  // Handle wallet connection
  const handleConnect = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      await retry(
        () => open(),
        UI_CONFIG.RETRY_ATTEMPTS,
        UI_CONFIG.RETRY_DELAY
      );
    } catch (error) {
      if (isUserRejectedError(error)) {
        setError('User rejected wallet connection');
      } else {
        const handledError = handleError(error, 'Wallet connection failed');
        setError(handledError.message);
      }
    } finally {
      setIsLoading(false);
    }
  }, [open]);

  // Handle wallet disconnection
  const handleDisconnect = useCallback(async () => {
    try {
      await retry(
        () => disconnect(),
        UI_CONFIG.RETRY_ATTEMPTS,
        UI_CONFIG.RETRY_DELAY
      );

      setBalance(null);
      setSymbol('');
      setError(null);
      setLastUpdated(null);
    } catch (error) {
      const handledError = handleError(error, 'Wallet disconnection failed');
      setError(handledError.message);
    }
  }, [disconnect]);

  // Handle balance refresh
  const handleRefreshBalance = useCallback(async () => {
    if (!walletProvider || !address) {
      setError('No connection available');
      return;
    }

    setIsLoading(true);
    try {
      await updateBalance();
    } catch (error) {
      const handledError = handleError(error, 'Balance refresh failed');
      setError(handledError.message);
    } finally {
      setIsLoading(false);
    }
  }, [walletProvider, address, updateBalance]);

  // Handle address copying
  const handleCopyAddress = useCallback(async () => {
    if (!address) return;

    try {
      const success = await copyToClipboard(address);
      if (!success) {
        throw new Error('Failed to copy address');
      }
      return { success: true, message: SUCCESS_MESSAGES.ADDRESS_COPIED };
    } catch (error) {
      const handledError = handleError(error, 'Address copy failed');
      return { success: false, message: handledError.message };
    }
  }, [address]);

  // Handle network switching
  const handleNetworkSwitch = useCallback(async () => {
    try {
      await retry(
        () => open({ view: 'Networks' }),
        UI_CONFIG.RETRY_ATTEMPTS,
        UI_CONFIG.RETRY_DELAY
      );
    } catch (error) {
      const handledError = handleError(error, 'Network switch failed');
      setError(handledError.message);
    }
  }, [open]);

  // Get formatted balance
  const formattedBalance = useMemo(() => {
    if (!balance) return '0';
    return formatBalance(balance, isSolana);
  }, [balance, isSolana]);

  // Get formatted address
  const formattedAddress = useMemo(() => {
    if (!address) return '';
    return formatAddress(address);
  }, [address]);

  // Get last connection info
  const lastConnectionInfo = useMemo(() => {
    return getLocalStorage(STORAGE_KEYS.LAST_CONNECTED_WALLET, null);
  }, []);

  // Wallet state
  const walletState = useMemo(
    () => ({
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
    }),
    [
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
    ]
  );

  // Wallet actions
  const walletActions = useMemo(
    () => ({
      connect: handleConnect,
      disconnect: handleDisconnect,
      refreshBalance: handleRefreshBalance,
      copyAddress: handleCopyAddress,
      switchNetwork: handleNetworkSwitch,
      updateBalance,
    }),
    [
      handleConnect,
      handleDisconnect,
      handleRefreshBalance,
      handleCopyAddress,
      handleNetworkSwitch,
      updateBalance,
    ]
  );

  return {
    ...walletState,
    ...walletActions,
    lastConnectionInfo,
  };
}
