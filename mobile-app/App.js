import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Alert, 
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  BackHandler
} from 'react-native';
import { WebView } from 'react-native-webview';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Network from 'expo-network';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [networkState, setNetworkState] = useState(null);
  const [webViewRef, setWebViewRef] = useState(null);
  const [canGoBack, setCanGoBack] = useState(false);

  // Your Flask server URL - Update this to your server's IP address
  // For development, replace 'localhost' with your computer's IP address
  // For production, use your deployed server URL
  const SERVER_URL = 'http://YOUR_PC_IP_HERE:5000'; // Replace YOUR_PC_IP_HERE with your actual IP

  useEffect(() => {
    checkNetworkConnection();
    
    // Handle Android back button
    const backAction = () => {
      if (canGoBack && webViewRef) {
        webViewRef.goBack();
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [canGoBack, webViewRef]);

  const checkNetworkConnection = async () => {
    try {
      const networkState = await Network.getNetworkStateAsync();
      setNetworkState(networkState);
      
      if (!networkState.isConnected) {
        setHasError(true);
        Alert.alert(
          'No Internet Connection',
          'Please check your internet connection and try again.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Network check failed:', error);
    }
  };

  const handleWebViewError = (syntheticEvent) => {
    const { nativeEvent } = syntheticEvent;
    console.error('WebView error: ', nativeEvent);
    setHasError(true);
    setIsLoading(false);
    
    Alert.alert(
      'Connection Error',
      `Cannot connect to StarChat server. Please make sure:\n\n1. Your Flask server is running on ${SERVER_URL}\n2. Your phone and computer are on the same network\n3. Your computer's firewall allows connections on port 5000`,
      [
        { text: 'Retry', onPress: () => {
          setHasError(false);
          setIsLoading(true);
        }},
        { text: 'OK' }
      ]
    );
  };

  const handleLoadStart = () => {
    setIsLoading(true);
    setHasError(false);
  };

  const handleLoadEnd = () => {
    setIsLoading(false);
  };

  const handleNavigationStateChange = (navState) => {
    setCanGoBack(navState.canGoBack);
  };

  // Inject CSS to make the web app more mobile-friendly
  const injectedCSS = `
    <style>
      /* Hide scrollbars and improve mobile experience */
      ::-webkit-scrollbar {
        display: none;
      }
      
      body {
        -webkit-overflow-scrolling: touch;
        overflow-x: hidden;
      }
      
      /* Improve touch targets */
      .btn, .character-card, .send-btn {
        min-height: 44px !important;
        min-width: 44px !important;
      }
      
      /* Better mobile layout */
      @media (max-width: 768px) {
        .sidebar {
          width: 100% !important;
          height: auto !important;
          max-height: 40vh !important;
        }
        
        .chat-area {
          height: 60vh !important;
        }
        
        .chat-input {
          font-size: 16px !important; /* Prevent zoom on iOS */
        }
      }
      
      /* Prevent text selection issues */
      * {
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        -khtml-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
      }
      
      /* Allow text selection in input fields */
      input, textarea {
        -webkit-user-select: text !important;
        -moz-user-select: text !important;
        -ms-user-select: text !important;
        user-select: text !important;
      }
    </style>
  `;

  const injectedJavaScript = `
    // Inject CSS
    const style = document.createElement('style');
    style.innerHTML = \`${injectedCSS.replace(/`/g, '\\`')}\`;
    document.head.appendChild(style);
    
    // Improve mobile experience
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
      document.head.appendChild(meta);
    }
    
    // Prevent zoom on input focus (iOS)
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('focus', () => {
        input.style.fontSize = '16px';
      });
    });
    
    true; // Required for injectedJavaScript
  `;

  if (hasError) {
    return (
      <SafeAreaView style={styles.container}>
        <ExpoStatusBar style="light" backgroundColor="#667eea" />
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Connection Error</Text>
          <Text style={styles.errorText}>
            Cannot connect to StarChat server.{'\n\n'}
            Please make sure:
          </Text>
          <Text style={styles.errorList}>
            • Your Flask server is running{'\n'}
            • Server URL is: {SERVER_URL}{'\n'}
            • Your phone and computer are on the same network{'\n'}
            • Firewall allows connections on port 5000
          </Text>
          <Text style={styles.errorInstructions}>
            To find your computer's IP address:{'\n'}
            • Windows: Run 'ipconfig' in Command Prompt{'\n'}
            • Mac/Linux: Run 'ifconfig' in Terminal{'\n'}
            • Look for your local IP (usually 192.168.x.x)
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ExpoStatusBar style="light" backgroundColor="#667eea" />
      
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#667eea" />
          <Text style={styles.loadingText}>Loading StarChat AI...</Text>
        </View>
      )}
      
      <WebView
        ref={(ref) => setWebViewRef(ref)}
        source={{ uri: SERVER_URL }}
        style={styles.webview}
        onError={handleWebViewError}
        onHttpError={handleWebViewError}
        onLoadStart={handleLoadStart}
        onLoadEnd={handleLoadEnd}
        onNavigationStateChange={handleNavigationStateChange}
        injectedJavaScript={injectedJavaScript}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        bounces={false}
        scrollEnabled={true}
        allowsBackForwardNavigationGestures={true}
        mixedContentMode="compatibility"
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        // Security settings
        originWhitelist={['*']}
        allowUniversalAccessFromFileURLs={true}
        allowFileAccessFromFileURLs={true}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#667eea',
    paddingTop: Constants.statusBarHeight,
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    zIndex: 1000,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#667eea',
    fontWeight: '600',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#dc3545',
    marginBottom: 20,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 24,
  },
  errorList: {
    fontSize: 14,
    color: '#666',
    textAlign: 'left',
    marginBottom: 20,
    lineHeight: 20,
  },
  errorInstructions: {
    fontSize: 12,
    color: '#888',
    textAlign: 'left',
    lineHeight: 18,
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 8,
  },
});