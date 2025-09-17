import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import PressableView from "./src/components/PressableView";
import SafeArea from "./src/components/SafeArea";
import {
  featuredCollections,
  forYouAudiobooks,
  playlistPlaceholderIconUrl,
  recentPlaylists,
  tabCategories,
} from "./src/data/content";

export default function App() {
  return (
    <SafeArea style={styles.appRoot}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        automaticallyAdjustContentInsets={false}
        automaticallyAdjustsScrollIndicatorInsets={false}
      >
        <View style={styles.topTabsRow}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tabsScroll}
            contentContainerStyle={styles.tabsContainer}
          >
            {tabCategories.map((category, index) => (
              <PressableView
                key={category}
                onPress={() => {}}
                style={[
                  styles.tabPill,
                  index === 0 ? styles.activeTabPill : styles.inactiveTabPill,
                ]}
              >
                <Text
                  style={[
                    styles.tabLabel,
                    index === 0
                      ? styles.activeTabLabel
                      : styles.inactiveTabLabel,
                  ]}
                >
                  {category}
                </Text>
              </PressableView>
            ))}
          </ScrollView>
        </View>

        <View style={styles.featuredGridContainer}>
          {featuredCollections.map((collection) => (
            <PressableView
              key={collection.id}
              onPress={() => {}}
              style={styles.featuredCard}
            >
              <View style={styles.featuredCardRow}>
                <Image
                  source={{ uri: playlistPlaceholderIconUrl }}
                  style={styles.featuredIcon}
                />

                <Text
                  style={styles.featuredTitle}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {collection.title}
                </Text>
              </View>
            </PressableView>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Recents</Text>

        <View style={styles.playlistsGridContainer}>
          {recentPlaylists.map((playlist) => (
            <PressableView
              key={playlist.id}
              onPress={() => {}}
              style={styles.playlistCard}
            >
              <ImageBackground
                source={{
                  uri: playlist.imageUrl,
                }}
                style={styles.playlistCover}
                imageStyle={styles.playlistCoverImage}
              >
                <View style={styles.playlistCoverOverlay} />
                <Text style={styles.playlistTitle}>{playlist.title}</Text>
              </ImageBackground>

              <View style={styles.playlistMetaRow}>
                <Text style={styles.playlistMetaText}>Playlist</Text>
                <Text style={styles.playlistMetaText}>{playlist.author}</Text>
              </View>
            </PressableView>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Audiobooks for you</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.audiobooksRow}
        >
          {forYouAudiobooks.map((audiobook) => (
            <PressableView
              key={audiobook.id}
              onPress={() => {}}
              style={styles.audiobookCard}
            >
              <Image
                source={{
                  uri: audiobook.coverUrl,
                }}
                style={styles.audiobookCover}
                resizeMode="cover"
              />
            </PressableView>
          ))}
        </ScrollView>
      </ScrollView>
    </SafeArea>
  );
}

const styles = StyleSheet.create({
  appRoot: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },

  scrollContent: {
    padding: 16,
    gap: 16,
  },

  topTabsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  appleLogo: {
    width: 28,
    height: 28,
    tintColor: "#5fd0ff",
  },

  tabsContainer: {
    flexDirection: "row",
    gap: 10,
    paddingRight: 8,
    alignItems: "center",
  },

  tabsScroll: {
    flex: 1,
  },

  tabPill: {
    borderRadius: 22,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  activeTabPill: {
    backgroundColor: "#20d062",
  },

  inactiveTabPill: {
    backgroundColor: "#3a3a3a",
  },

  tabLabel: {
    fontSize: 16,
    fontWeight: "600",
  },

  activeTabLabel: {
    color: "#0a0a0a",
  },

  inactiveTabLabel: {
    color: "#e6e6e6",
  },

  featuredGridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  featuredCard: {
    backgroundColor: "#3a3a3a",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 16,
    height: 72,
    justifyContent: "center",
    width: "48%",
  },

  featuredCardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  featuredIcon: {
    width: 28,
    height: 28,
    tintColor: "#5fd0ff",
  },

  featuredTitle: {
    color: "#e6e6e6",
    fontSize: 18,
    fontWeight: "600",
    lineHeight: 22,
    flex: 1,
  },

  sectionTitle: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "800",
  },

  playlistsGridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  playlistCard: {
    width: "48%",
    gap: 8,
    marginBottom: 14,
  },

  playlistCover: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 10,
    overflow: "hidden",
    justifyContent: "flex-end",
  },

  playlistCoverImage: {
    borderRadius: 10,
  },

  playlistCoverOverlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.25)",
  },

  playlistTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "800",
    padding: 10,
  },

  playlistMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  playlistMetaText: {
    color: "#d0d0d0",
    fontSize: 14,
    fontWeight: "600",
  },

  audiobooksRow: {
    flexDirection: "row",
    gap: 12,
    paddingRight: 8,
  },

  audiobookCard: {
    width: 240,
    backgroundColor: "#f2f2f2",
    borderRadius: 12,
    overflow: "hidden",
  },

  audiobookCover: {
    width: "100%",
    aspectRatio: 16 / 9,
  },
});
