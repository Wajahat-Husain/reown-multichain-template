import { VALIDATION_RULES, ERROR_MESSAGES } from '@constants';

// Address formatting and validation
export function formatAddress(address, start = 8, end = 6) {
  if (!address || typeof address !== 'string') return '';
  if (address.length <= start + end) return address;
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}

export function isValidSolanaAddress(address) {
  if (!address || typeof address !== 'string') return false;
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address);
}

export function isValidEVMAddress(address) {
  if (!address || typeof address !== 'string') return false;
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

export function detectNetworkType(address) {
  if (!address) return 'unknown';

  if (isValidEVMAddress(address)) {
    return 'evm';
  } else if (isValidSolanaAddress(address)) {
    return 'solana';
  }

  return 'unknown';
}

// Balance formatting
export function formatBalance(balance, isSolana = false, decimals = 4) {
  if (balance === null || balance === undefined || balance === '') return '0';

  try {
    const numericBalance =
      typeof balance === 'string' ? parseFloat(balance) : balance;

    if (isNaN(numericBalance)) return '0';

    if (isSolana) {
      // Solana balance is in lamports
      const sol = numericBalance / 1e9;
      return sol.toFixed(decimals);
    } else {
      // EVM balance is in wei
      const eth = numericBalance / 1e18;
      return eth.toFixed(decimals);
    }
  } catch (error) {
    console.error('Error formatting balance:', error);
    return '0';
  }
}

// Clipboard utilities
export async function copyToClipboard(text) {
  if (!text || typeof text !== 'string') {
    throw new Error('Invalid text provided for clipboard copy');
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback for non-secure contexts
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();

      const result = document.execCommand('copy');
      document.body.removeChild(textArea);
      return result;
    }
  } catch (error) {
    console.error('Failed to copy text to clipboard:', error);
    return false;
  }
}

// Validation utilities
export function validateMessage(message) {
  if (!message || typeof message !== 'string') {
    return { isValid: false, error: 'Message is required' };
  }

  if (message.length < VALIDATION_RULES.MESSAGE_MIN_LENGTH) {
    return { isValid: false, error: 'Message is too short' };
  }

  if (message.length > VALIDATION_RULES.MESSAGE_MAX_LENGTH) {
    return { isValid: false, error: 'Message is too long' };
  }

  return { isValid: true, error: null };
}

// Storage utilities
export function setLocalStorage(key, value) {
  try {
    const serializedValue = JSON.stringify(value);
    localStorage.setItem(key, serializedValue);
    return true;
  } catch (error) {
    console.error('Failed to set localStorage:', error);
    return false;
  }
}

export function getLocalStorage(key, defaultValue = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Failed to get localStorage:', error);
    return defaultValue;
  }
}

export function removeLocalStorage(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Failed to remove localStorage:', error);
    return false;
  }
}

// Error handling utilities
export function handleError(error, context = '') {
  const errorMessage = error?.message || error?.toString() || ERROR_MESSAGES.UNKNOWN_ERROR;
  const fullContext = context ? `${context}: ${errorMessage}` : errorMessage;

  console.error(fullContext, error);

  return {
    message: errorMessage,
    context: fullContext,
    timestamp: new Date().toISOString(),
    stack: error?.stack
  };
}

export function isNetworkError(error) {
  return error?.name === 'NetworkError' ||
    error?.message?.includes('network') ||
    error?.message?.includes('fetch');
}

export function isUserRejectedError(error) {
  return error?.code === 4001 ||
    error?.message?.includes('user rejected') ||
    error?.message?.includes('User rejected');
}

// Retry utilities
export async function retry(fn, maxAttempts = 3, delay = 1000) {
  let lastError;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      if (attempt === maxAttempts) {
        throw error;
      }

      // Don't retry user rejections
      if (isUserRejectedError(error)) {
        throw error;
      }

      // Exponential backoff
      const backoffDelay = delay * Math.pow(2, attempt - 1);
      await new Promise(resolve => setTimeout(resolve, backoffDelay));
    }
  }

  throw lastError;
}

// Time utilities
export function formatDate(date, options = {}) {
  try {
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      return 'Invalid Date';
    }

    return dateObj.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      ...options
    });
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Invalid Date';
  }
}
