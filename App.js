import React, { useRef, useEffect } from "react";
import { View,Text,Animated,Image,StyleSheet,ScrollView,Pressable,Linking,ActivityIndicator,Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  useFonts,
  Poppins_700Bold,
  Poppins_400Regular,
} from "@expo-google-fonts/poppins";

export default function App() {
  // animaciones
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;

  const student = {
    name: "Joseph Rafael Orozco Mendez",
    bio: "Futuro ingeniero informático, campeón de microfutbol y adicto al League of Legends.",
    photo: require("./assets/Jr.jpg"),
    songs: [
      { title: "Trueno, DJ Premier - 344", url: "https://www.youtube.com/watch?v=-v-XiBhtAAM" },
      { title: "OZIL - PIRLO", url: "https://www.youtube.com/watch?v=NMGz_75umVQ" },
    ],
  };

  const [fontsLoaded] = useFonts({
    Poppins_700Bold,
    Poppins_400Regular,
  });

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={loadingStyles.container}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 12 }}>Cargando recursos...</Text>
      </View>
    );
  }

  return (
    <LinearGradient colors={["#dbeafe", "#f5f7fb"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Animated.View style={{ transform: [{ scale }], opacity }}>
            <Image source={student.photo} style={styles.photo} />
          </Animated.View>

          <Text style={styles.title}>{student.name}</Text>
          <Text style={styles.bio}>{student.bio}</Text>

          <View style={styles.buttonsWrap}>
            {student.songs.map((song, index) => (
              <Pressable
                key={index}
                style={({ pressed }) => [
                  styles.button,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => Linking.openURL(song.url)}
              >
                <Text style={styles.buttonText}>{song.title}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
const loadingStyles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    width: Platform.OS === "web" ? "85%" : "92%",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    elevation: 6,
  },
  photo: {
    width: 180,
    height: 180,
    borderRadius: 90,
    marginBottom: 16,
    borderWidth: 5,
    borderColor: "#000000",
  },
  title: {
    fontSize: 22,
    fontFamily: "Poppins_700Bold",
    marginBottom: 8,
    textAlign: "center",
    color: "#0f172a",
  },
  bio: {
    fontSize: 14,
    fontFamily: "Poppins_400Regular",
    textAlign: "center",
    marginBottom: 18,
    color: "#475569",
  },
  buttonsWrap: { width: "100%", alignItems: "center" },
  button: {
    backgroundColor: "#000000",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 30,
    marginBottom: 12,
    width: "50%",
    alignItems: "center",
  },
  buttonPressed: { opacity: 0.75 },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
