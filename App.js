import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  PanResponder,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// ---------------------------------------------------------------
// Change these to your own details
// ---------------------------------------------------------------
const NAME = "Ralph Anthony Lising";
const COURSE = "BSIT";
const SCHOOL = "CVSU Indang Main Campus";
const ONLINE_IMAGE = "https://picsum.photos/id/1015/800/400";

const HOBBIES = [
  "Biking",
  "Jogging",
  "Beach trips",
  "Helping with household chores",
  "Eating good food (fried chicken included!)",
  "Learning React Native",
];

export default function App() {
  // SafeAreaProvider supplies the safe-area insets to everything below it.
  // react-native-safe-area-context requires it at the top of the app.
  return (
    <SafeAreaProvider>
      <ProfileScreen />
    </SafeAreaProvider>
  );
}

function ProfileScreen() {
  // Measurements used to draw the custom scrollbar
  const [contentHeight, setContentHeight] = useState(0);
  const [visibleHeight, setVisibleHeight] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [trackHeight, setTrackHeight] = useState(0);

  const canScroll = contentHeight > visibleHeight + 1;
  const visibleRatio = contentHeight > 0 ? Math.min(visibleHeight / contentHeight, 1) : 1;
  const thumbHeight = Math.max(trackHeight * visibleRatio, 36);
  const maxThumbY = Math.max(trackHeight - thumbHeight, 0);
  const maxScroll = Math.max(contentHeight - visibleHeight, 1);
  const thumbY = canScroll ? (scrollY / maxScroll) * maxThumbY : 0;

  const handleScroll = (event) => {
    setScrollY(event.nativeEvent.contentOffset.y);
  };

  const handleLayout = (event) => {
    setVisibleHeight(event.nativeEvent.layout.height);
  };

  const handleContentSizeChange = (width, height) => {
    setContentHeight(height);
  };

  // ----------------------------------------------------------------
  // The scrollbar is draggable: PanResponder moves the thumb, and the
  // ScrollView follows with scrollTo().
  // ----------------------------------------------------------------
  const scrollRef = useRef(null);
  const dragStart = useRef(0);

  // Latest numbers, read inside the gesture handlers
  const metrics = useRef({});
  metrics.current = { maxScroll, maxThumbY, thumbHeight };

  const scrollToThumb = (thumbTop) => {
    const m = metrics.current;
    const y =
      m.maxThumbY > 0 ? (thumbTop / m.maxThumbY) * m.maxScroll : 0;
    scrollRef.current?.scrollTo({ y, animated: false });
  };

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const scrollbarResponder = useRef(
    PanResponder.create({
      // Take every touch inside the bar area, both tap and drag
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      // Tap or grab: centre the thumb on the finger
      onPanResponderGrant: (event) => {
        const m = metrics.current;
        const thumbTop = clamp(
          event.nativeEvent.locationY - m.thumbHeight / 2,
          0,
          m.maxThumbY
        );
        dragStart.current = thumbTop;
        scrollToThumb(thumbTop);
      },

      // Drag: move the thumb by the gesture distance
      onPanResponderMove: (event, gesture) => {
        const m = metrics.current;
        const thumbTop = clamp(
          dragStart.current + gesture.dy,
          0,
          m.maxThumbY
        );
        scrollToThumb(thumbTop);
      },
    })
  ).current;

  return (
    // SafeAreaView keeps the content away from the notch / status bar.
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      {/* StatusBar: light text because the header is dark */}
      <StatusBar barStyle="light-content" backgroundColor={COLORS.header} />

      {/* ---------- HEADER ---------- */}
      <View style={styles.header}>
        <Image
          source={require("./assets/profile.png")}
          style={styles.avatar}
        />
        <Text style={styles.name}>{NAME}</Text>
        <Text style={styles.course}>{COURSE}</Text>
        <Text style={styles.school}>{SCHOOL}</Text>
      </View>

      {/* ---------- BODY (scrollable) ---------- */}
      <View style={styles.body}>
        <ScrollView
          ref={scrollRef}
          style={styles.scrollView}
          contentContainerStyle={styles.bodyContent}
          onScroll={handleScroll}
          onLayout={handleLayout}
          onContentSizeChange={handleContentSizeChange}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <Text style={styles.bio}>
              Hello! I am Ralph Anthony Lising, a third-year BS Information
              Technology student at Cavite State University – Indang Main
              Campus. I enjoy building simple, useful apps. I started with plain
              HTML and CSS on the web, and I am now learning React Native so I
              can publish the same ideas as mobile applications.
              {"\n\n"}
              When I am not coding, I usually go biking or jogging to clear my
              head, or spend a quiet afternoon at the beach to relax. At home, I
              like helping with the household chores because it gives me a good
              break from the screen. I also enjoy good food — nothing beats
              fried chicken after a long day. I am always happy to help my
              classmates with their activities and to debug their code, which is
              also how I learn the most. My goal this semester is to become
              comfortable with React Native components, Flexbox layout, and
              connecting an app to a simple back end so that I can finish a
              capstone project that actually solves a problem in our community.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Online Image</Text>
            {/* Online images need an explicit width and height */}
            <Image source={{ uri: ONLINE_IMAGE }} style={styles.banner} />
            <Text style={styles.caption}>
              Loaded from a URL using source=&#123;&#123; uri: "..." &#125;&#125;
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Hobbies</Text>
            {HOBBIES.map((hobby, index) => (
              <View key={hobby} style={styles.hobbyRow}>
                <Text style={styles.hobbyNumber}>{index + 1}</Text>
                <Text style={styles.hobbyText}>{hobby}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.endNote}>— end of profile —</Text>
        </ScrollView>

        {/* Custom scrollbar: a plain View, so it is visible on Android,
            iOS and the web (React Native Web ignores the native indicator).
            It is also draggable — grab the thumb or tap the track. */}
        <View style={styles.scrollTouchArea} {...scrollbarResponder.panHandlers}>
          <View
            style={[styles.scrollbar, !canScroll && styles.scrollbarHidden]}
            onLayout={(event) =>
              setTrackHeight(event.nativeEvent.layout.height)
            }
          >
            {canScroll && trackHeight > 0 && (
              <View
                style={[
                  styles.scrollThumb,
                  { height: thumbHeight, transform: [{ translateY: thumbY }] },
                ]}
              />
            )}
          </View>
        </View>
      </View>

      {/* ---------- FOOTER ---------- */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Laboratory 6 · React Native</Text>
        <Text style={styles.footerTextSmall}>BSIT · 2026</Text>
      </View>
    </SafeAreaView>
  );
}

// ---------------------------------------------------------------
// Colors
// ---------------------------------------------------------------
const COLORS = {
  header: "#0F172A",
  accent: "#38BDF8",
  background: "#F1F5F9",
  card: "#FFFFFF",
  text: "#0F172A",
  muted: "#64748B",
  scrollTrack: "#E2E8F0",
  scrollThumb: "#94A3B8",
};

// ---------------------------------------------------------------
// Styles – all written with StyleSheet.create()
// ---------------------------------------------------------------
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.header,
  },
  header: {
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: COLORS.header,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,        // half of width/height = perfect circle
    borderWidth: 3,
    borderColor: COLORS.accent,
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  course: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.accent,
    marginTop: 4,
  },
  school: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 2,
  },
  body: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  bodyContent: {
    padding: 16,
    paddingRight: 26,        // leave room for the scrollbar
    paddingBottom: 24,
  },
  scrollTouchArea: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    width: 24,               // wide enough to grab with a finger
    alignItems: "center",
  },
  scrollbar: {
    flex: 1,
    width: 6,
    marginVertical: 8,
    borderRadius: 3,
    backgroundColor: COLORS.scrollTrack,
  },
  scrollbarHidden: {
    backgroundColor: "transparent",
  },
  scrollThumb: {
    width: 6,
    borderRadius: 3,
    backgroundColor: COLORS.scrollThumb,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.muted,
    textAlign: "justify",
  },
  banner: {
    width: "100%",
    height: 160,
    borderRadius: 10,
    backgroundColor: COLORS.background,
  },
  caption: {
    fontSize: 11,
    color: COLORS.muted,
    fontStyle: "italic",
    marginTop: 6,
  },
  hobbyRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
  },
  hobbyNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    textAlign: "center",
    lineHeight: 24,
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
    backgroundColor: COLORS.accent,
    marginRight: 10,
    overflow: "hidden",
  },
  hobbyText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  endNote: {
    textAlign: "center",
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.header,
    borderTopWidth: 2,
    borderTopColor: COLORS.accent,
  },
  footerText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  footerTextSmall: {
    fontSize: 11,
    color: "#94A3B8",
  },
});
