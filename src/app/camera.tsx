import { CameraView, useCameraPermissions } from 'expo-camera';
import { Image } from 'expo-image';
import { useIsFocused } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PermissionHelp } from '@/components/permission-help';
import { Body, Button, Caption } from '@/components/ui';
import { colors, spacing } from '@/constants/theme';

export default function CameraScreen() {
  const ref = useRef<CameraView>(null);
  const isFocused = useIsFocused();
  const insets = useSafeAreaInsets();
  const [permission, requestPermission] = useCameraPermissions();
  const [ready, setReady] = useState(false);
  const [uri, setUri] = useState<string>();
  const [error, setError] = useState('');
  const edges = { paddingBottom: insets.bottom + 16, paddingLeft: insets.left + 16, paddingRight: insets.right + 16 };

  // null means the phone is still checking.
  if (!permission) return <ActivityIndicator style={styles.fill} color={colors.green} />;

  if (!permission.granted) {
    return (
      <View style={[styles.panel, edges]}>
        <PermissionHelp
          canAskAgain={permission.canAskAgain}
          why="The camera is used to photograph your receipt."
          askLabel="Allow camera"
          onAsk={requestPermission}
        />
      </View>
    );
  }

  const snap = async () => {
    try {
      const photo = await ref.current?.takePictureAsync();
      if (photo) setUri(photo.uri);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'The photo failed.');
    }
  };

  const retake = () => {
    setUri(undefined);
    // The preview starts again, so wait for onCameraReady again.
    setReady(false);
  };

  if (uri) {
    return (
      <View style={styles.fill}>
        <Image source={{ uri }} style={styles.fill} contentFit="contain" accessibilityLabel="The photo you took" />
        <View style={[styles.panel, edges]}>
          <Caption>This file is in the cache, so the phone can delete it. To keep it, copy it with expo-file-system or upload it.</Caption>
          <Button label="Take another" onPress={retake} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.fill}>
      {/* Only one preview can run, so stop it when this screen is not in front. */}
      {isFocused && (
        <CameraView
          ref={ref}
          style={styles.fill}
          facing="back"
          onCameraReady={() => setReady(true)}
          onMountError={(event) => setError(event.message)}
        />
      )}
      <View style={[styles.panel, edges]}>
        {error !== '' && <Body>{error} Simulators have no camera, so use a real phone.</Body>}
        <Button label={ready ? 'Take photo' : 'Starting the camera'} disabled={!ready} onPress={snap} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  panel: { gap: spacing.md, paddingTop: spacing.md },
});
