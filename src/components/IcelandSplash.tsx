import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, Image, StyleSheet, View } from 'react-native';
import Svg, { Circle, Path, Polygon } from 'react-native-svg';

const AnimatedView = Animated.View;
const WAVE_PATHS = [
  { d: 'M50 205C90 170 150 165 200 185C250 205 300 190 350 160L350 232L50 232Z', fill: '#8FD3DE' },
  { d: 'M50 217C100 187 160 187 210 207C260 227 310 212 350 187L350 238L50 238Z', fill: '#2AA7BD' },
  { d: 'M62 232C112 207 172 212 222 227C272 242 322 227 345 207L345 250L62 250Z', fill: '#14829A' },
];

function point(radius: number, angle: number) {
  const radians = (angle * Math.PI) / 180;
  return [
    (200 + radius * Math.cos(radians)).toFixed(1),
    (150 + radius * Math.sin(radians)).toFixed(1),
  ].join(',');
}

function rayPoints(index: number) {
  const angle = -190 + (index * 200) / 18;
  const halfAngle = 4.6;
  return [
    point(44, angle - halfAngle),
    point(82, angle - halfAngle * 0.5),
    point(82, angle + halfAngle * 0.5),
    point(44, angle + halfAngle),
  ].join(' ');
}

function VectorScene({
  logoOpacity,
  sceneOpacity,
  sunY,
  sunOpacity,
  rayScale,
  rayOpacity,
  waveX,
  waveOpacity,
  birdX,
  birdY,
  birdOpacity,
  nameY,
  nameOpacity,
  subtitleY,
  subtitleOpacity,
}: {
  logoOpacity: Animated.Value;
  sceneOpacity: Animated.Value;
  sunY: Animated.Value;
  sunOpacity: Animated.Value;
  rayScale: Animated.Value;
  rayOpacity: Animated.Value;
  waveX: Animated.Value[];
  waveOpacity: Animated.Value[];
  birdX: Animated.Value;
  birdY: Animated.Value;
  birdOpacity: Animated.Value;
  nameY: Animated.Value;
  nameOpacity: Animated.Value;
  subtitleY: Animated.Value;
  subtitleOpacity: Animated.Value;
}) {
  const rays = useMemo(() => Array.from({ length: 19 }, (_, index) => rayPoints(index)), []);

  return (
    <View style={styles.stage}>
      <Animated.Image
        accessible={false}
        resizeMode="contain"
        source={require('../../assets/iceland-logo.png')}
        style={[styles.launchLogo, { opacity: logoOpacity }]}
      />

      <AnimatedView pointerEvents="none" style={[styles.scene, { opacity: sceneOpacity }]}>
        <AnimatedView style={[styles.scene, { transform: [{ translateY: sunY }], opacity: sunOpacity }]}>
          <Svg width="100%" height="100%" viewBox="0 0 400 350">
            <Circle cx="200" cy="150" r="34" fill="#F7941D" />
          </Svg>
          <AnimatedView style={[styles.scene, { transform: [{ scale: rayScale }], opacity: rayOpacity }]}>
            <Svg width="100%" height="100%" viewBox="0 0 400 350">
              {rays.map((points, index) => <Polygon key={index} points={points} fill="#F7941D" />)}
            </Svg>
          </AnimatedView>
        </AnimatedView>

        {WAVE_PATHS.map((wave, index) => (
          <AnimatedView
            key={wave.fill}
            style={[styles.scene, { transform: [{ translateX: waveX[index] }], opacity: waveOpacity[index] }]}
          >
            <Svg width="100%" height="100%" viewBox="0 0 400 350">
              <Path d={wave.d} fill={wave.fill} />
            </Svg>
          </AnimatedView>
        ))}

        <AnimatedView style={[styles.scene, { transform: [{ translateX: birdX }, { translateY: birdY }], opacity: birdOpacity }]}>
          <Svg width="100%" height="100%" viewBox="0 0 400 350">
            <Path d="M88 95q8-9 16 0q8-9 16 0" fill="none" stroke="#2AA7BD" strokeWidth="3" strokeLinecap="round" />
            <Path d="M290 80q6-7 12 0q6-7 12 0" fill="none" stroke="#2AA7BD" strokeWidth="3" strokeLinecap="round" />
          </Svg>
        </AnimatedView>

        <AnimatedView style={[styles.scene, { transform: [{ translateY: nameY }], opacity: nameOpacity }]}>
          <Image
            accessible={false}
            resizeMode="contain"
            source={require('../../assets/iceland-wordmark-name.png')}
            style={styles.wordmarkName}
          />
        </AnimatedView>
        <AnimatedView style={[styles.scene, { transform: [{ translateY: subtitleY }], opacity: subtitleOpacity }]}>
          <Image
            accessible={false}
            resizeMode="contain"
            source={require('../../assets/iceland-wordmark-subtitle.png')}
            style={styles.wordmarkSubtitle}
          />
        </AnimatedView>
      </AnimatedView>
    </View>
  );
}

export default function IcelandSplash({
  reduceMotion,
  onComplete,
}: {
  reduceMotion: boolean | null;
  onComplete: () => void;
}) {
  const [finished, setFinished] = useState(false);
  const logoOpacity = useRef(new Animated.Value(1)).current;
  const sceneOpacity = useRef(new Animated.Value(0)).current;
  const sunY = useRef(new Animated.Value(70)).current;
  const sunOpacity = useRef(new Animated.Value(0)).current;
  const rayScale = useRef(new Animated.Value(0.2)).current;
  const rayOpacity = useRef(new Animated.Value(0)).current;
  const waveX = useRef(WAVE_PATHS.map(() => new Animated.Value(-60))).current;
  const waveOpacity = useRef(WAVE_PATHS.map(() => new Animated.Value(0))).current;
  const birdX = useRef(new Animated.Value(-30)).current;
  const birdY = useRef(new Animated.Value(10)).current;
  const birdOpacity = useRef(new Animated.Value(0)).current;
  const nameY = useRef(new Animated.Value(12)).current;
  const nameOpacity = useRef(new Animated.Value(0)).current;
  const subtitleY = useRef(new Animated.Value(12)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduceMotion === null) return;
    let mounted = true;
    const finish = () => {
      if (!mounted) return;
      setFinished(true);
      onComplete();
    };

    if (reduceMotion) {
      const timer = setTimeout(finish, 1000);
      return () => {
        mounted = false;
        clearTimeout(timer);
      };
    }

    const timing = (
      value: Animated.Value,
      toValue: number,
      duration: number,
      delay = 0,
      easing = Easing.out(Easing.cubic),
    ) => Animated.sequence([
      ...(delay ? [Animated.delay(delay)] : []),
      Animated.timing(value, { toValue, duration, easing, useNativeDriver: true }),
    ]);

    const motions: Animated.CompositeAnimation[] = [
      Animated.sequence([
        Animated.timing(logoOpacity, { toValue: 0, duration: 220, useNativeDriver: true }),
        Animated.delay(3280),
        Animated.timing(logoOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]),
      Animated.sequence([
        Animated.timing(sceneOpacity, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.delay(3280),
        Animated.timing(sceneOpacity, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]),
      timing(sunY, 0, 1600),
      timing(sunOpacity, 1, 700),
      Animated.parallel([
        timing(rayScale, 1, 700, 500, Easing.out(Easing.back(1.2))),
        timing(rayOpacity, 1, 700, 500),
      ]),
      ...waveX.map((value, index) => Animated.parallel([
        timing(value, 0, 1400, 100 + index * 150),
        timing(waveOpacity[index], 1, 700, 100 + index * 150),
      ])),
      Animated.parallel([
        timing(birdX, 0, 3400),
        timing(birdY, 0, 3400),
        timing(birdOpacity, 1, 900, 300),
      ]),
      Animated.parallel([
        timing(nameY, 0, 800, 2000, Easing.out(Easing.quad)),
        timing(nameOpacity, 1, 800, 2000, Easing.out(Easing.quad)),
      ]),
      Animated.parallel([
        timing(subtitleY, 0, 800, 2400, Easing.out(Easing.quad)),
        timing(subtitleOpacity, 1, 800, 2400, Easing.out(Easing.quad)),
      ]),
    ];

    const animation = Animated.parallel(motions);
    animation.start();
    const timer = setTimeout(finish, 3800);
    return () => {
      mounted = false;
      animation.stop();
      clearTimeout(timer);
    };
  }, [birdOpacity, birdX, birdY, logoOpacity, nameOpacity, nameY, onComplete, rayOpacity, rayScale, reduceMotion, sceneOpacity, subtitleOpacity, subtitleY, sunOpacity, sunY, waveOpacity, waveX]);

  return (
    <View style={styles.root} pointerEvents="none">
      {finished || reduceMotion === null ? (
        <Image
          accessible={false}
          resizeMode="contain"
          source={require('../../assets/iceland-logo.png')}
          style={styles.finalLogo}
        />
      ) : reduceMotion ? (
        <Image
          accessible={false}
          resizeMode="contain"
          source={require('../../assets/iceland-logo.png')}
          style={styles.finalLogo}
        />
      ) : (
        <VectorScene
          logoOpacity={logoOpacity}
          sceneOpacity={sceneOpacity}
          sunY={sunY}
          sunOpacity={sunOpacity}
          rayScale={rayScale}
          rayOpacity={rayOpacity}
          waveX={waveX}
          waveOpacity={waveOpacity}
          birdX={birdX}
          birdY={birdY}
          birdOpacity={birdOpacity}
          nameY={nameY}
          nameOpacity={nameOpacity}
          subtitleY={subtitleY}
          subtitleOpacity={subtitleOpacity}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  stage: {
    width: 280,
    height: 245,
  },
  scene: {
    ...StyleSheet.absoluteFill,
  },
  launchLogo: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  finalLogo: {
    width: 250,
    height: 244,
  },
  wordmarkName: {
    position: 'absolute',
    width: '88%',
    height: '15%',
    left: '6%',
    top: '70%',
  },
  wordmarkSubtitle: {
    position: 'absolute',
    width: '78%',
    height: '10%',
    left: '11%',
    top: '87%',
  },
});
