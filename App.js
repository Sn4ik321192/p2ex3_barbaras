import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  Button,
  ScrollView,
} from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

const startNews = [
  {
    id: "1",
    title: "Открытие нового парка",
    text: "В городе открылся новый парк с зонами отдыха, спортивными площадками и велодорожками. Жители смогут гулять, заниматься спортом и проводить время с семьёй.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
  },
  {
    id: "2",
    title: "Технологическая выставка",
    text: "Сегодня прошла выставка современных технологий. Посетители увидели роботов, умные устройства и новые мобильные приложения.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
  },
  {
    id: "3",
    title: "Спортивные соревнования",
    text: "В спортивном комплексе прошли городские соревнования. Участники состязались в беге, футболе и плавании.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",
  },
];

function HomeScreen({ navigation }) {
  const [news, setNews] = useState(startNews);

  const addArticle = (article) => {
    setNews([article, ...news]);
  };

  return (
    <View style={styles.container}>
      <Button
        title="Добавить новость"
        onPress={() => navigation.navigate("AddNews", { addArticle })}
      />

      <FlatList
        data={news}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Details", { article: item })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.shortText}>
              {item.text.length > 90
                ? item.text.slice(0, 90) + "..."
                : item.text}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

function DetailsScreen({ route }) {
  const { article } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: article.image }} style={styles.bigImage} />
      <Text style={styles.fullTitle}>{article.title}</Text>
      <Text style={styles.fullText}>{article.text}</Text>
    </ScrollView>
  );
}

function AddNewsScreen({ navigation, route }) {
  const { addArticle } = route.params;

  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [image, setImage] = useState("");

  const saveNews = () => {
    if (!title || !text || !image) {
      alert("Заполни все поля");
      return;
    }

    const newArticle = {
      id: Date.now().toString(),
      title,
      text,
      image,
    };

    addArticle(newArticle);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Заголовок</Text>
      <TextInput
        style={styles.input}
        placeholder="Введите заголовок"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Полный текст</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Введите текст новости"
        value={text}
        onChangeText={setText}
        multiline
      />

      <Text style={styles.label}>Ссылка на картинку</Text>
      <TextInput
        style={styles.input}
        placeholder="https://..."
        value={image}
        onChangeText={setImage}
      />

      <Button title="Сохранить новость" onPress={saveNews} />
    </ScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Новости" }} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ title: "Статья" }} />
        <Stack.Screen name="AddNews" component={AddNewsScreen} options={{ title: "Добавить новость" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f2f2f2",
  },
  card: {
    backgroundColor: "white",
    marginTop: 15,
    padding: 12,
    borderRadius: 12,
  },
  image: {
    width: "100%",
    height: 160,
    borderRadius: 10,
  },
  bigImage: {
    width: "100%",
    height: 250,
    borderRadius: 10,
    marginBottom: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
  },
  shortText: {
    fontSize: 14,
    marginTop: 6,
    color: "#555",
  },
  fullTitle: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
  },
  fullText: {
    fontSize: 18,
    lineHeight: 26,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 5,
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  textArea: {
    height: 120,
    textAlignVertical: "top",
  },
});