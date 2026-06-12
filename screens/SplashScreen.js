import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
  PanResponder,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Gyroscope } from 'expo-sensors';

const { width } = Dimensions.get('window');
const PARTICLE_COUNT = 12;
const ORBIT_RADIUS = 95;

const AuthLanding = ({ navigation }) => {
  /* ================= CORE ANIMATIONS ================= */
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  /* ================= TILT ================= */
  const tiltX = useRef(new Animated.Value(0)).current;
  const tiltY = useRef(new Animated.Value(0)).current;

  /* ================= PARALLAX BACKGROUND ================= */
  const bgX = useRef(new Animated.Value(0)).current;
  const bgY = useRef(new Animated.Value(0)).current;

  /* ================= EFFECTS ================= */
  const glowAnim = useRef(new Animated.Value(0)).current;
  const shimmerAnim = useRef(new Animated.Value(-width)).current;
  const orbitAnim = useRef(new Animated.Value(0)).current;

  const particles = Array.from({ length: PARTICLE_COUNT });

  /* ================= GYROSCOPE ================= */
  useEffect(() => {
    Gyroscope.setUpdateInterval(16);

    const sub = Gyroscope.addListener(({ x, y }) => {
      Animated.spring(tiltX, {
        toValue: y * 15,
        useNativeDriver: true,
      }).start();

      Animated.spring(tiltY, {
        toValue: x * 15,
        useNativeDriver: true,
      }).start();

      bgX.setValue(x * 20);
      bgY.setValue(y * 20);
    });

    return () => sub.remove();
  }, []);

  /* ================= TOUCH TILT + HAPTICS ================= */
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      },
      onPanResponderMove: (_, g) => {
        tiltX.setValue(g.dy / 8);
        tiltY.setValue(-g.dx / 8);
      },
      onPanResponderRelease: () => {
        Animated.spring(tiltX, { toValue: 0, useNativeDriver: true }).start();
        Animated.spring(tiltY, { toValue: 0, useNativeDriver: true }).start();
      },
    })
  ).current;

  /* ================= START ANIMATIONS ================= */
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 900, useNativeDriver: true }),
    ]).start();

    Animated.timing(rotateAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.timing(orbitAnim, {
        toValue: 1,
        duration: 10000,
        useNativeDriver: true,
      })
    ).start();

    const loop = () => {
      shimmerAnim.setValue(-width);
      glowAnim.setValue(0);

      Animated.parallel([
        Animated.timing(shimmerAnim, {
          toValue: width,
          duration: 2200,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(glowAnim, { toValue: 1, duration: 1100, useNativeDriver: true }),
          Animated.timing(glowAnim, { toValue: 0, duration: 1100, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(scaleAnim, { toValue: 1.08, duration: 1100, useNativeDriver: true }),
          Animated.timing(scaleAnim, { toValue: 1, duration: 1100, useNativeDriver: true }),
        ]),
      ]).start(loop);
    };

    loop();
  }, []);

  /* ================= INTERPOLATIONS ================= */
  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const orbitRotate = orbitAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const glowInterpolate = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(18,153,47,0.25)', 'rgba(18,153,146,0.65)'],
  });

  /* ================= UI ================= */
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Animated.View
        style={[
          styles.parallaxBg,
          { transform: [{ translateX: bgX }, { translateY: bgY }] },
        ]}
      >
        <LinearGradient colors={['#e0f2f1', '#ffffff']} style={{ flex: 1 }} />
      </Animated.View>

      <SafeAreaView style={{ flex: 1 }}>
        <Animated.View
          style={[
            styles.animatedContainer,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View style={styles.logoWrapper}>
            <Animated.View
              {...panResponder.panHandlers}
              style={{
                transform: [
                  { perspective: 800 },
                  { rotate: rotateInterpolate },
                  { scale: scaleAnim },
                  {
                    rotateX: tiltX.interpolate({
                      inputRange: [-20, 20],
                      outputRange: ['-20deg', '20deg'],
                    }),
                  },
                  {
                    rotateY: tiltY.interpolate({
                      inputRange: [-20, 20],
                      outputRange: ['-20deg', '20deg'],
                    }),
                  },
                ],
              }}
            >
              <Image source={require('../assets/goldapp.jpg')} style={styles.logo} />

              <Animated.View
                style={[styles.glowOverlay, { backgroundColor: glowInterpolate }]}
              />

              <Animated.View
                style={[styles.shimmer, { transform: [{ translateX: shimmerAnim }] }]}
              >
                <LinearGradient
                  colors={['transparent', 'rgba(22,109,0,1)', 'transparent']}
                  style={styles.shimmerGradient}
                />
              </Animated.View>

              {/* 🔥 THICK YELLOW SPARK ORBIT */}
              <Animated.View
                style={[styles.orbitContainer, { transform: [{ rotate: orbitRotate }] }]}
              >
                {particles.map((_, i) => {
                  const angle = (360 / PARTICLE_COUNT) * i;
                  return (
                    <View
                      key={i}
                      style={[
                        styles.particle,
                        {
                          transform: [
                            { rotate: `${angle}deg` },
                            { translateX: ORBIT_RADIUS },
                          ],
                        },
                      ]}
                    />
                  );
                })}
              </Animated.View>
            </Animated.View>
          </View>

          <Text style={styles.title}>G Buyer</Text>
          <Text style={styles.tagline}>Buy Smart. Sell Secure</Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                navigation.navigate('Signup');
              }}
            >
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                navigation.navigate('Login');
              }}
            >
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
};

export default AuthLanding;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1 },
  parallaxBg: { ...StyleSheet.absoluteFillObject },
  animatedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoWrapper: { marginBottom: 20 },
  logo: { width: 180, height: 180, borderRadius: 30 },
  glowOverlay: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 30,
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: -80,
    width: 80,
    height: '100%',
  },
  shimmerGradient: { width: '100%', height: '100%' },
  orbitContainer: {
    position: 'absolute',
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* 🔥 THICK GOLD SPARK PARTICLES */
  particle: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFD700',
    shadowColor: '#FFD700',
    shadowOpacity: 0.9,
    shadowRadius: 8,
    elevation: 10,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#004d1aff',
    marginBottom: 6,
  },
  tagline: {
    fontSize: 18,
    color: '#006666',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 20,
    elevation: 6,
  },
  button: {
    backgroundColor: '#129992ff',
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 15,
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
