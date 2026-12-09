import { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, View } from 'react-native';
import { router } from 'expo-router';
import { useMe } from '@/api/hooks';
import { useAuthStore } from '@/store/authStore';
import { HOME_ROUTE, homeForRoles } from '@/lib/roles';
import IcelandSplash from '@/components/IcelandSplash';

export default function Boot() {
  const hydrated = useAuthStore((s) => s.hydrated);
  const token = useAuthStore((s) => s.token);
  const me = useMe(Boolean(token));
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);
  const [animationFinished, setAnimationFinished] = useState(false);
  const opacity = useRef(new Animated.Value(1)).current;
  const redirectStarted = useRef(false);
  const handleSplashComplete = useCallback(() => setAnimationFinished(true), []);

  useEffect(() => {
    let mounted = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      if (mounted) setReduceMotion(enabled);
    });

    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (mounted) setReduceMotion(enabled);
      })
      .catch(() => {
        if (mounted) setReduceMotion(false);
      });

    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (!token || !me.isError) return;
    const interval = setInterval(() => {
      void me.refetch();
    }, 5000);
    return () => clearInterval(interval);
  }, [me.isError, me.refetch, token]);

  const appReady = hydrated && (!token || (!me.isLoading && Boolean(me.data)));

  useEffect(() => {
    if (!animationFinished || !appReady || redirectStarted.current) return;

    const destination = !token
      ? '/login'
      : me.data
        ? (HOME_ROUTE[homeForRoles(me.data.user.roles)] as never)
        : null;
    if (!destination) return;
    redirectStarted.current = true;

    Animated.timing(opacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) router.replace(destination);
    });
  }, [animationFinished, appReady, me.data, opacity, token]);

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{ flex: 1, backgroundColor: '#FFFFFF', opacity }}
    >
      <IcelandSplash reduceMotion={reduceMotion} onComplete={handleSplashComplete} />
    </Animated.View>
  );
}
