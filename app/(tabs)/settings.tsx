import { createSettingsStyles } from "@/assets/styles/settings.styles";
import Dangerzone from "@/components/Dangerzone";
import Preferences from "@/components/Preferences";
import ProgressStats from "@/components/ProgressStats";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SettingsScreen = () => {
  const { colors } = useTheme();

  const setttingsStyles = createSettingsStyles(colors);

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={setttingsStyles.container}
    >
      <SafeAreaView style={setttingsStyles.safeArea}>
        {/* HEADER */}
        <View style={setttingsStyles.header}>
          <View style={setttingsStyles.titleContainer}>
            <LinearGradient
              colors={colors.gradients.primary}
              style={setttingsStyles.iconContainer}
            >
              <Ionicons name="settings" size={28} color="#ffffff" />
            </LinearGradient>
            <Text style={setttingsStyles.title}>Setttings</Text>
          </View>
        </View>

        <ScrollView
          style={setttingsStyles.scrollView}
          contentContainerStyle={setttingsStyles.content}
          showsVerticalScrollIndicator={false}
        >
          <ProgressStats />
          {/* preferences */}
          <Preferences />
          {/* Danger Zone */}
          <Dangerzone />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default SettingsScreen;
