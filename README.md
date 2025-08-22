# Reown Multi-Chain Template

A professional, secure, and well-structured multi-chain Web3 template using Reown's AppKit, supporting seamless wallet connections and interactions across Ethereum, BSC, and Solana networks.

## 🚀 Features

### Core Features

- **Multi-Chain Support**: Ethereum, BSC, Solana (Mainnet & Testnets)
- **Professional UI/UX**: Modern, responsive design with dark theme
- **Security First**: Comprehensive error handling, validation, and security headers
- **Performance Optimized**: Lazy loading, code splitting, and PWA support
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation

### Technical Features

- **React 19**: Latest React with hooks and modern patterns
- **Vite**: Fast build tool with hot module replacement
- **TypeScript Ready**: Full TypeScript support (optional)
- **PWA Support**: Progressive Web App capabilities
- **SEO Optimized**: Meta tags, Open Graph, and structured data

### Wallet Features

- **Wallet Connection**: Support for multiple wallet types
- **Balance Display**: Real-time balance updates
- **Network Switching**: Seamless network transitions
- **Message Signing**: Cross-chain message signing
- **Transaction History**: View and track transactions
- **Address Management**: Copy and format addresses

## 📦 Installation

### Prerequisites

- Node.js 18+
- npm 9+ or yarn
- Git

### Quick Start

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/reown-multichain-template.git
   cd reown-multichain-template
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp env.example .env.local
   ```

   Edit `.env.local` and add your Reown Project ID:

   ```env
   VITE_PUBLIC_PROJECT_ID=your_reown_project_id_here
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Required
VITE_PUBLIC_PROJECT_ID=your_reown_project_id_here

# Optional
VITE_APP_NAME=Reown Multi-Chain Template
VITE_APP_DESCRIPTION=Professional multi-chain Web3 template
VITE_SUPPORT_EMAIL=support@example.com
```

### AppKit Configuration

Edit `src/constants/index.js` to customize:

- **Networks**: Add/remove supported networks
- **Features**: Enable/disable specific features
- **UI**: Customize colors, themes, and branding
- **Security**: Configure security settings

### Network Configuration

Supported networks by default:

```javascript
// Ethereum
- Mainnet (Chain ID: 1)
- Sepolia Testnet (Chain ID: 11155111)

// BSC
- Mainnet (Chain ID: 56)
- Testnet (Chain ID: 97)

// Solana
- Mainnet (Chain ID: 101)
- Devnet (Chain ID: 103)
```

## 🛠️ Development

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run type-check   # TypeScript type checking

# Security
npm run security-check # Audit dependencies
```

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ErrorBoundary.jsx
│   ├── LoadingSpinner.jsx
│   └── WalletConnect.jsx
├── config/             # Configuration files
│   └── appkit.js       # AppKit initialization
├── constants/          # App constants and config
│   └── index.js        # Centralized constants
├── hooks/              # Custom React hooks
│   ├── useWallet.js    # Wallet management hook
│   └── useMessageSigning.js
├── pages/              # Page components
│   └── Home.jsx
├── utils/              # Utility functions
│   └── index.js        # Helper functions
├── App.jsx             # Main app component
├── App.css             # Global styles
└── main.jsx            # App entry point
```

### Adding New Features

1. **New Network Support**

   ```javascript
   // Add to src/constants/index.js
   export const NETWORKS = {
     // ... existing networks
     NEW_NETWORK: {
       id: 'eip155:1234',
       name: 'New Network',
       chainId: 1234,
       nativeCurrency: { symbol: 'NEW', decimals: 18 },
       rpcUrl: 'https://rpc.newnetwork.com',
       blockExplorer: 'https://explorer.newnetwork.com',
       icon: '🆕',
     },
   };
   ```

2. **New Component**

   ```javascript
   // Create src/components/NewComponent.jsx
   import React from 'react';
   import { useWallet } from '@hooks/useWallet';

   const NewComponent = () => {
     const { isConnected, address } = useWallet();

     return <div className='new-component'>{/* Your component content */}</div>;
   };

   export default NewComponent;
   ```

3. **New Hook**

   ```javascript
   // Create src/hooks/useNewFeature.js
   import { useState, useEffect } from 'react';

   export function useNewFeature() {
     const [data, setData] = useState(null);

     useEffect(() => {
       // Your hook logic
     }, []);

     return { data };
   }
   ```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deployment Options

1. **Vercel** (Recommended)

   ```bash
   npm install -g vercel
   vercel
   ```

2. **Netlify**
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`

3. **GitHub Pages**

   ```bash
   npm run build
   # Deploy dist/ folder to gh-pages branch
   ```

4. **Custom Server**
   - Upload `dist/` contents to your web server
   - Configure server for SPA routing

### Environment Variables for Production

Set these in your deployment platform:

```env
VITE_PUBLIC_PROJECT_ID=your_production_project_id
NODE_ENV=production
```

## 🔒 Security

### Security Features

- **Content Security Policy**: Prevents XSS attacks
- **Security Headers**: X-Frame-Options, X-Content-Type-Options, etc.
- **Input Validation**: All user inputs are validated
- **Error Handling**: Secure error messages without sensitive data
- **Dependency Auditing**: Regular security audits

### Best Practices

1. **Never expose private keys or secrets**
2. **Validate all user inputs**
3. **Use HTTPS in production**
4. **Keep dependencies updated**
5. **Implement rate limiting for API calls**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes
4. Commit your changes: `git commit -am 'Add new feature'`
5. Push to the branch: `git push origin feature/new-feature`
6. Submit a pull request

### Code Style

- Write meaningful commit messages
- Update documentation
- Follow React best practices

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Getting Help

- **Documentation**: Check this README and inline code comments
- **Issues**: Create an issue on GitHub
- **Discussions**: Use GitHub Discussions for questions
- **Email**: Contact support@example.com

### Common Issues

1. **AppKit not initializing**
   - Check your Project ID in environment variables
   - Ensure you have a valid Reown account

2. **Wallet connection failing**
   - Check browser console for errors
   - Ensure wallet extension is installed
   - Try refreshing the page

3. **Build errors**
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility

## 🔄 Updates

### Version History

- **v1.0.0**: Initial release with multi-chain support
- **v1.1.0**: Added PWA support and performance optimizations
- **v1.2.0**: Enhanced security and error handling

### Updating

```bash
# Pull latest changes
git pull origin main

# Install updated dependencies
npm install

# Start development server
npm run dev
```

## 🙏 Acknowledgments

- [Reown](https://reown.com) for the AppKit
- [React](https://reactjs.org) team for the amazing framework
- [Vite](https://vitejs.dev) for the fast build tool
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework

---

**Made with ❤️ by the Reown community**
