import "@/global.css";
import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);
 
export default function App() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link href="/onboarding" className="bg-primary mt-4 p-2 text-accent border border-b-black">Go to Onboarding</Link>
      <Link href="/(auth)/sign-in" className="bg-primary mt-4 p-2 text-accent border border-b-black">SignIn</Link>
      <Link href="/(auth)/sign-up" className="bg-primary mt-4 p-2 text-accent border border-b-black">Create Account</Link>

      <Link href="/subscriptions/spotify">Spotify Subscription</Link>
      <Link
        href={{
          pathname:"/subscriptions/[id]",
          params: {id: "claude"},
        }}
      >Claude Max Subscription</Link>
    </SafeAreaView>
  );
}