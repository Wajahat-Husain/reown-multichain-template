// ----- Environment Configuration -----
export const ENV_CONFIG = {
  PROJECT_ID: import.meta.env.VITE_PUBLIC_PROJECT_ID,
  NODE_ENV: import.meta.env.NODE_ENV || 'development',
  IS_DEVELOPMENT: import.meta.env.DEV || true,
  IS_PRODUCTION: import.meta.env.PROD || false,
  SERVER_BASE_URL: import.meta.env.VITE_SERVER_BASE_URL || '',
  APP_VERSION: __APP_VERSION__,
  BUILD_TIME: __BUILD_TIME__,
};

// ----- App Configuration -----
export const APP_CONFIG = {
  NAME: 'Reown Multi-Chain Template',
  DESCRIPTION: 'Professional multi-chain React template using Reown AppKit',
  VERSION: ENV_CONFIG.APP_VERSION,
  AUTHOR: 'Wajahat Hussain',
  REPOSITORY: 'https://github.com/Wajahat-Husain/reown-multichain-template',
  SUPPORT_EMAIL: 'wajahatsudozai1309@gmail.com',
};

// ----- Network Configuration -----
export const NETWORKS = {
  ETHEREUM_MAINNET: {
    id: 'eip155:1',
    name: 'Ethereum Mainnet',
    chainId: 1,
    nativeCurrency: { symbol: 'ETH', decimals: 18 },
    rpcUrl: 'https://ethereum.publicnode.com',
    blockExplorer: 'https://etherscan.io',
    icon: '⚡',
  },
  ETHEREUM_SEPOLIA: {
    id: 'eip155:11155111',
    name: 'Ethereum Sepolia',
    chainId: 11155111,
    nativeCurrency: { symbol: 'ETH', decimals: 18 },
    rpcUrl: 'https://sepolia.infura.io/v3/',
    blockExplorer: 'https://sepolia.etherscan.io',
    icon: '⚡',
  },
  BSC_MAINNET: {
    id: 'eip155:56',
    name: 'BNB Smart Chain',
    chainId: 56,
    nativeCurrency: { symbol: 'BNB', decimals: 18 },
    rpcUrl: 'https://bsc-dataseed.binance.org',
    blockExplorer: 'https://bscscan.com',
    icon: '🟡',
  },
  BSC_TESTNET: {
    id: 'eip155:97',
    name: 'BSC Testnet',
    chainId: 97,
    nativeCurrency: { symbol: 'tBNB', decimals: 18 },
    rpcUrl: 'https://data-seed-prebsc-1-s1.binance.org:8545',
    blockExplorer: 'https://testnet.bscscan.com',
    icon: '🟡',
  },
  SOLANA_MAINNET: {
    id: 'solana:101',
    name: 'Solana Mainnet',
    chainId: 101,
    nativeCurrency: { symbol: 'SOL', decimals: 9 },
    rpcUrl: 'https://api.mainnet-beta.solana.com',
    blockExplorer: 'https://solscan.io',
    icon: '🔗',
  },
  SOLANA_DEVNET: {
    id: 'solana:103',
    name: 'Solana Devnet',
    chainId: 103,
    nativeCurrency: { symbol: 'SOL', decimals: 9 },
    rpcUrl: 'https://api.devnet.solana.com',
    blockExplorer: 'https://solscan.io/?cluster=devnet',
    icon: '🔗',
  },
};

// ----- Default Network -----
export const DEFAULT_NETWORK = NETWORKS.ETHEREUM_SEPOLIA;

// ----- AppKit Configuration -----
export const APPKIT_CONFIG = {
  METADATA: {
    name: APP_CONFIG.NAME,
    description: APP_CONFIG.DESCRIPTION,
    url: ENV_CONFIG.SERVER_BASE_URL,
    icons: [
      'https://avatars.githubusercontent.com/u/179229932',
      'https://raw.githubusercontent.com/solana-labs/solana/master/docs/img/logo-horizontal.png',
    ],
  },
  FEATURES: {
    analytics: true,
    swaps: false, // Disabled for enterprise security
    email: true,
    socials: ['google', 'discord', 'apple', 'facebook'],
    connectMethodsOrder: ['email', 'social', 'wallet'],
    legalCheckbox: true,
    emailShowWallets: true,
  },
  CONNECTOR_IMAGES: {
    walletConnect: 'https://images.mydapp.com/walletconnect.png',
  },
  FEATURED_WALLET_IDS: [],
  EXCLUDE_WALLET_IDS: [],
  ENABLE_WALLET_CONNECT: true,
  ENABLE_NETWORK_SWITCH: true,
  ALL_WALLETS: 'ALL',
  DEFAULT_ACCOUNT_TYPES: { eip155: 'eoa', solana: 'eoa' },
  TERMS_CONDITIONS_URL: 'https://example.com/terms',
  PRIVACY_POLICY_URL: 'https://example.com/privacy',
};

// UI Configuration
export const UI_CONFIG = {
  TOAST_DURATION: 4000,
  TOAST_SUCCESS_DURATION: 3000,
  TOAST_ERROR_DURATION: 5000,
  LOADING_TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
  ANIMATION_DURATION: 250,
};

// Error Messages
export const ERROR_MESSAGES = {
  WALLET_CONNECTION_FAILED: 'Failed to connect wallet. Please try again.',
  NETWORK_SWITCH_FAILED: 'Failed to switch network. Please try again.',
  BALANCE_FETCH_FAILED: 'Failed to fetch balance. Please try again.',
  MESSAGE_SIGN_FAILED: 'Failed to sign message. Please try again.',
  DISCONNECT_FAILED: 'Failed to disconnect wallet. Please try again.',
  INVALID_ADDRESS: 'Invalid wallet address.',
  INSUFFICIENT_BALANCE: 'Insufficient balance for this transaction.',
  NETWORK_NOT_SUPPORTED: 'This network is not supported.',
  PROJECT_ID_MISSING:
    'Project ID is required. Please check your environment variables.',
  UNKNOWN_ERROR: 'An unknown error occurred. Please try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  WALLET_CONNECTED: 'Wallet connected successfully!',
  NETWORK_SWITCHED: 'Network switched successfully!',
  BALANCE_UPDATED: 'Balance updated successfully!',
  MESSAGE_SIGNED: 'Message signed successfully!',
  WALLET_DISCONNECTED: 'Wallet disconnected successfully!',
  ADDRESS_COPIED: 'Address copied to clipboard!',
};

// Validation Rules
export const VALIDATION_RULES = {
  ADDRESS_MIN_LENGTH: 26,
  ADDRESS_MAX_LENGTH: 44,
  MESSAGE_MIN_LENGTH: 1,
  MESSAGE_MAX_LENGTH: 1000,
  PROJECT_ID_MIN_LENGTH: 10,
};

// Local Storage Keys
export const STORAGE_KEYS = {
  LAST_CONNECTED_WALLET: 'reown_last_wallet',
};
