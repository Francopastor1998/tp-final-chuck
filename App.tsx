import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  ScrollView,
  StatusBar,
} from "react-native";

const traducirTexto = async (texto: string): Promise<string> => {
  try {
    const url = `https://lingva.ml/api/v1/en/es/${encodeURIComponent(texto)}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.translation) {
      return data.translation;
    }
    
    return texto;
  } catch (error) {
    console.error("Error en traducción:", error);
    return texto;
  }
};

const chuckImages = [
  "https://media.revistagq.com/photos/5e662a77f7c7d90008fcc899/16:9/w_4000,h_2250,c_limit/GettyImages-692007776.jpg",
  "https://www.ozarksfirst.com/wp-content/uploads/sites/65/2021/01/bffa689e69f048508c2d333865e136e0.jpg?w=2500&h=1440&crop=1",
  "https://www.lavanguardia.com/files/og_thumbnail/uploads/2020/03/10/5fa908e2329b4.jpeg",
  "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/VW32KHIW7NAP7DFRGEL2E4SXZU.jpg",
  "https://media.losandes.com.ar/adjuntos/368/migration/resizer/v2/34ZBZILN2VBBTG63WOFXOHAAIM.jpg",
  "https://hips.hearstapps.com/hmg-prod/images/portrait-of-the-american-actor-chuck-norris.jpg",
  "https://vz.cnwimg.com/wp-content/uploads/2020/04/Chuck-Norris.jpg?x45160",
  "https://cdn.hobbyconsolas.com/sites/navi.axelspringer.es/public/media/image/2023/11/chuck-norris-3231330.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOU46fELoVJW2F62UgfZ1_-OtwGpb9Taf6WA&s",
  "https://i0.wp.com/tomatazos.buscafs.com/2015/03/feliz-cumpleanos-chuck-norris.png?quality=75&strip=all",
  "https://www.tribute.ca/news/wp-content/uploads/2015/04/chucknorris.jpg"
];

export default function App() {
  const [original, setOriginal] = useState("");
  const [traducida, setTraducida] = useState("");
  const [imagen, setImagen] = useState("");
  const [cargando, setCargando] = useState(false);

  const cargarMeme = async () => {
    try {
      setCargando(true);

      const response = await fetch("https://api.chucknorris.io/jokes/random");
      const data = await response.json();
      const frase = data.value;
      
      setOriginal(frase);

      const traduccion = await traducirTexto(frase);
      setTraducida(traduccion);

      const randomIndex = Math.floor(Math.random() * chuckImages.length);
      const imagenSeleccionada = chuckImages[randomIndex];
      setImagen(imagenSeleccionada);

      setCargando(false);
    } catch (error) {
      console.error("Error:", error);
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarMeme();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#e8f4f8" />
      {cargando ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#e63946" />
          <Text style={styles.loadingText}>Cargando...</Text>
        </View>
      ) : (
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >

          <View style={styles.section}>
            <Text style={styles.label}>Sin traducir:</Text>
            <Text style={styles.text}>{original}</Text>
          </View>


          <View style={styles.section}>
            <Text style={styles.label}>Traducción:</Text>
            <Text style={styles.text}>{traducida}</Text>
          </View>

          {imagen ? (
            <View style={styles.imageContainer}>
              <Image source={{ uri: imagen }} style={styles.image} />
            </View>
          ) : null}

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={cargarMeme}
          >
            <Text style={styles.buttonText}>Nueva frase de Chuck</Text>
          </Pressable>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e8f4f8",
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },

  scrollView: {
    flex: 1,
  },

  content: {
    padding: 20,
    paddingTop: 60,
  },

  section: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 10,
  },

  text: {
    fontSize: 15,
    color: "#666",
    lineHeight: 22,
  },

  imageContainer: {
    marginBottom: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 250,
  },

  button: {
    backgroundColor: "#e63946",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#c1121f",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  buttonPressed: {
    backgroundColor: "#c1121f",
    opacity: 0.9,
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});