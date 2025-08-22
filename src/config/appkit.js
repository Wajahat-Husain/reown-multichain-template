import { createAppKit } from '@reown/appkit/react';
import { SolanaAdapter } from '@reown/appkit-adapter-solana/react';
import { EthersAdapter } from '@reown/appkit-adapter-ethers';
import {
  mainnet,
  sepolia,
  bsc,
  bscTestnet,
  solana,
  solanaDevnet,
} from '@reown/appkit/networks';
import {
  ENV_CONFIG,
  APPKIT_CONFIG,
  NETWORKS,
  DEFAULT_NETWORK,
  ERROR_MESSAGES,
} from '@constants';

// ----- Creates and configures AppKit adapters -----
function createAdapters() {
  try {
    const ethersAdapter = new EthersAdapter();
    const solanaAdapter = new SolanaAdapter();

    return [ethersAdapter, solanaAdapter];
  } catch (error) {
    throw new Error(`Failed to create adapters: ${error.message}`);
  }
}

// ----- Gets the list of supported networks -----
function supportedNetworks() {
  return [
    mainnet, // Ethereum Mainnet
    sepolia, // Ethereum Sepolia
    bsc, // BNB Smart Chain
    bscTestnet, // BSC Testnet
    solana, // Solana Mainnet
    solanaDevnet, // Solana Devnet
  ];
}

//----- Initializes the AppKit with proper configuration and error handling -----
export async function initializeAppKit() {
  try {
    if (!ENV_CONFIG.PROJECT_ID)
      throw new Error(ERROR_MESSAGES.PROJECT_ID_MISSING);

    const adapters = createAdapters();

    const networks = supportedNetworks();

    // Create AppKit configuration
    const config = {
      adapters,
      networks,
      metadata: APPKIT_CONFIG.METADATA,
      projectId: ENV_CONFIG.PROJECT_ID,
      defaultAccountTypes: APPKIT_CONFIG.DEFAULT_ACCOUNT_TYPES,
      features: APPKIT_CONFIG.FEATURES,
      connectorImages: APPKIT_CONFIG.CONNECTOR_IMAGES,
      featuredWalletIds: APPKIT_CONFIG.FEATURED_WALLET_IDS,
      excludeWalletIds: APPKIT_CONFIG.EXCLUDE_WALLET_IDS,
      enableWalletConnect: APPKIT_CONFIG.ENABLE_WALLET_CONNECT,
      enableNetworkSwitch: APPKIT_CONFIG.ENABLE_NETWORK_SWITCH,
      debug: ENV_CONFIG.IS_DEVELOPMENT,
      allWallets: APPKIT_CONFIG.ALL_WALLETS,
      defaultNetwork: DEFAULT_NETWORK,
      termsConditionsUrl: APPKIT_CONFIG.TERMS_CONDITIONS_URL,
      privacyPolicyUrl: APPKIT_CONFIG.PRIVACY_POLICY_URL,
    };

    // ----- Initialize AppKit -----
    createAppKit(config);

    console.log('✅ Multi-chain AppKit initialized successfully');
    console.log('📱 Supported networks:', networks.length);
    console.log('🔗 Adapters loaded:', adapters.length);
    console.log('🌐 Default network:', DEFAULT_NETWORK.name);

    return config;
  } catch (error) {
    console.error('❌ Failed to initialize AppKit:', error);
    throw error;
  }
}

/**
 * Gets the current AppKit configuration
 */
export function getAppKitConfig() {
  return {
    projectId: ENV_CONFIG.PROJECT_ID,
    networks: supportedNetworks(),
    metadata: APPKIT_CONFIG.METADATA,
    features: APPKIT_CONFIG.FEATURES,
    defaultNetwork: DEFAULT_NETWORK,
  };
}

//----- Validates if AppKit is properly initialized -----
export function isAppKitInitialized() {
  try {
    // This is a basic check - in a real implementation you might want to check
    // if the AppKit instance exists and is properly configured
    return !!ENV_CONFIG.PROJECT_ID;
  } catch (error) {
    return false;
  }
}

export { ENV_CONFIG, APPKIT_CONFIG, NETWORKS, DEFAULT_NETWORK };
