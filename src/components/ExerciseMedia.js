import { useState } from 'react';
import { Image, Modal, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import { borderRadius, colors, spacing, typography } from '../styles/colors';

export default function ExerciseMedia({ exercise }) {
  const [showVideo, setShowVideo] = useState(false);

  // Izvuci YouTube video ID iz URL-a
  const getYoutubeVideoId = (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/watch\?.+&v=))([\w-]{11})/);
    return match ? match[1] : null;
  };

  const videoId = getYoutubeVideoId(exercise.videoUrl);

  return (
    <View style={styles.container}>
      {/* Thumbnail sa play dugmetom */}
      <TouchableOpacity 
        onPress={() => setShowVideo(true)} 
        activeOpacity={0.9}
        style={styles.thumbnailContainer}
      >
        <Image
          source={{ uri: exercise.thumbnailUrl || exercise.gifUrl }}
          style={styles.thumbnail}
          resizeMode="cover"
        />
        <View style={styles.playOverlay}>
          <View style={styles.playButton}>
            <Text style={styles.playIcon}>▶️</Text>
          </View>
          <Text style={styles.playText}>Pogledaj demonstraciju</Text>
        </View>
      </TouchableOpacity>

      {/* Video Modal */}
      <Modal
        visible={showVideo}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowVideo(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity 
              onPress={() => setShowVideo(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>✕ Zatvori</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>{exercise.nameSr}</Text>
          </View>

          <View style={styles.videoContainer}>
            {videoId ? (
              <YoutubePlayer
                height={250}
                videoId={videoId}
                play={showVideo}
              />
            ) : (
              <Text style={styles.errorText}>Video nije dostupan</Text>
            )}
          </View>

          {/* Opis vježbe */}
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionTitle}>📖 Opis vježbe:</Text>
            <Text style={styles.descriptionText}>{exercise.description}</Text>

            {exercise.tips && exercise.tips.length > 0 && (
              <>
                <Text style={styles.tipsTitle}>💡 Saveti:</Text>
                {exercise.tips.map((tip, index) => (
                  <Text key={index} style={styles.tipText}>• {tip}</Text>
                ))}
              </>
            )}
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.md,
  },
  thumbnailContainer: {
    position: 'relative',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: 200,
    backgroundColor: colors.surface2,
  },
  playOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  playIcon: {
    fontSize: 30,
  },
  playText: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    padding: spacing.lg,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  closeButton: {
    alignSelf: 'flex-start',
    marginBottom: spacing.sm,
  },
  closeButtonText: {
    ...typography.bodyLarge,
    color: colors.primary,
  },
  modalTitle: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  videoContainer: {
    backgroundColor: colors.surface,
    marginTop: spacing.md,
  },
  errorText: {
    ...typography.bodyRegular,
    color: colors.error,
    textAlign: 'center',
    padding: spacing.xl,
  },
  descriptionContainer: {
    padding: spacing.lg,
  },
  descriptionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  descriptionText: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  tipsTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  tipText: {
    ...typography.bodyRegular,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    paddingLeft: spacing.sm,
  },
});
