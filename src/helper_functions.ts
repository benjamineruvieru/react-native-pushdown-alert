import { DeviceEventEmitter } from 'react-native';
import type { OpenAlertData } from './types';
import { Platform, StatusBar, Dimensions } from 'react-native';

export const showNotification = (event: OpenAlertData) => {
  DeviceEventEmitter.emit('openNotification', event);
};

/**
 * Custom hook to get safe area insets without dependency on react-native-safe-area-context
 * This provides basic safe area support for the top inset which is what we need for the alert
 */
export const useSafeAreaInsets = () => {
  const getTopInset = () => {
    if (Platform.OS === 'ios') {
      const { height } = Dimensions.get('window');
      // Common iOS device safe area top values
      // iPhone X and newer with notch/dynamic island typically have 44-59px
      // iPhone with status bar only typically have 20px
      if (height >= 812) {
        // iPhone X and newer (with notch/dynamic island)
        return 44;
      } else {
        // Older iPhones (with traditional status bar)
        return 20;
      }
    } else if (Platform.OS === 'android') {
      // On Android, use StatusBar height
      return StatusBar.currentHeight ?? 0;
    } else {
      // Web and other platforms
      return 0;
    }
  };

  return {
    top: getTopInset(),
    bottom: 0,
    left: 0,
    right: 0,
  };
};
