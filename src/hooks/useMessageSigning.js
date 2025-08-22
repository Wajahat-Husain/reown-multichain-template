import { useState, useCallback } from 'react';
import { useAppKitProvider, useAppKitNetworkCore } from '@reown/appkit/react';
import {
  validateMessage,
  handleError,
  retry,
  isUserRejectedError,
} from '@utils';
import { ERROR_MESSAGES, SUCCESS_MESSAGES, UI_CONFIG } from '@constants';

export function useMessageSigning() {
  const [isSigning, setIsSigning] = useState(false);
  const [signature, setSignature] = useState(null);
  const [error, setError] = useState(null);

  const { caipNetworkId } = useAppKitNetworkCore();
  const { walletProvider: evmProvider } = useAppKitProvider('eip155');
  const { walletProvider: solanaProvider } = useAppKitProvider('solana');

  const isSolana = caipNetworkId?.includes('solana:');
  const isEvm = caipNetworkId?.includes('eip155:');
  const walletProvider = isEvm ? evmProvider : solanaProvider;

  const signMessage = useCallback(
    async (message, address) => {
      if (!walletProvider || !address) {
        setError('Wallet not connected');
        return null;
      }

      // Validate message
      const validation = validateMessage(message);
      if (!validation.isValid) {
        setError(validation.error);
        return null;
      }

      setIsSigning(true);
      setError(null);
      setSignature(null);

      try {
        let result;

        if (isEvm) {
          // EVM message signing
          const hexMsg = '0x' + Buffer.from(message, 'utf8').toString('hex');
          result = await retry(
            () =>
              walletProvider.request({
                method: 'personal_sign',
                params: [hexMsg, address],
              }),
            UI_CONFIG.RETRY_ATTEMPTS,
            UI_CONFIG.RETRY_DELAY
          );
        } else if (isSolana) {
          // Solana message signing
          const encodedMessage = new TextEncoder().encode(message);
          result = await retry(
            () => walletProvider.signMessage(encodedMessage),
            UI_CONFIG.RETRY_ATTEMPTS,
            UI_CONFIG.RETRY_DELAY
          );
        } else {
          throw new Error('Unsupported network for message signing');
        }

        setSignature(result);
        return result;
      } catch (error) {
        if (isUserRejectedError(error)) {
          setError('User rejected message signing');
        } else {
          const handledError = handleError(error, 'Message signing failed');
          setError(handledError.message);
        }
        return null;
      } finally {
        setIsSigning(false);
      }
    },
    [walletProvider, isEvm, isSolana]
  );

  const clearSignature = useCallback(() => {
    setSignature(null);
    setError(null);
  }, []);

  return {
    signMessage,
    clearSignature,
    isSigning,
    signature,
    error,
    isSolana,
    isEvm,
  };
}
