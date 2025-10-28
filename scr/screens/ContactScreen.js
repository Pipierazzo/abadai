import * as Clipboard from "expo-clipboard";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ContactScreen() {
  const handleCopy = async (text, label) => {
    await Clipboard.setStringAsync(text);
    Alert.alert("Copiado!", `${label} copiado para a área de transferência.`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.title}>Sobre Nós</Text>

        <Text style={styles.description}>
          Somos estudantes da Estácio e desenvolvemos um projeto voltado para ONGs
          que buscam apoio, seja por meio de doações ou trabalho voluntário. Nosso
          propósito é aproximar pessoas que desejam ajudar das instituições que
          precisam de suporte, tornando o processo de contribuição mais simples,
          acessível e engajado.
        </Text>

        <Text style={styles.description}>
          Acreditamos que, ao facilitar essa conexão, fortalecemos ações sociais e
          incentivamos a transformação da comunidade.
        </Text>
      </View>

      <View style={styles.contactContainer}>
        <TouchableOpacity onPress={() => handleCopy("ajudaaiapp0@gmail.com", "E-mail")}>
          <Text style={styles.contactText}>📧 ajudaaiapp0@gmail.com</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => handleCopy("(16) 99999-9999", "Telefone")}>
          <Text style={styles.contactText}>📞 (16) 99999-9999</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center", // ➤ adiciona esta linha
    padding: 20,
    backgroundColor: "#f6f6f6",
  },
  box: {
    backgroundColor: "#FFD700",
    borderRadius: 12,
    padding: 20,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#000",
  },
  title: {
    fontSize: 26,
    marginBottom: 15,
    fontWeight: "bold",
    textAlign: "center",
    color: "#333",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 10,
    color: "#555",
  },
  contactContainer: {
    marginTop: 25,
    width: "100%",
    gap: 14,
    alignItems: "center",
  },
  contactText: {
    fontSize: 18,
    color: "#007BFF",
    textDecorationLine: "underline",
  },
});
