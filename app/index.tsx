import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Note, useNotesStore } from "@/store/noteSote";
import { Ionicons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { notes: datas, removeNote } = useNotesStore();

  const [notes, setNotes] = React.useState<Note[]>(datas);
  const [searchVisible, setSearchVisible] = React.useState(false);
  const [searchText, setSearchText] = React.useState("");

  React.useEffect(() => {
    setNotes(datas);
  }, [datas]);

  // Search handler
  const SearchHandler = (text: string) => {
    setSearchText(text);
    if (text.trim()) {
      const newNotes = datas.filter((note) =>
        note.title.toLowerCase().includes(text.toLowerCase())
      );
      setNotes(newNotes);
    } else {
      setNotes(datas);
    }
  };

  const onPressHandler = (id: number) => {
    router.push(`/note-detail?id=${id}`);
  };

  const DeleteHandler = (id: number) => {
    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          removeNote(id);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Floating Plus Icon */}
      <Link style={styles.plusIcon} href="/note-detail">
        <ThemedText style={styles.MainplusIcon}>+</ThemedText>
      </Link>

      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText style={styles.title}>My Notes</ThemedText>

        {/* Search Toggle Button */}
        <TouchableOpacity onPress={() => setSearchVisible(!searchVisible)}>
          <Ionicons
            name={searchVisible ? "close" : "search"}
            size={28}
            color={"#4CAF50"}
          />
        </TouchableOpacity>
      </ThemedView>

      {/* Search Box */}
      {searchVisible && (
        <ThemedView style={styles.searchBoxContainer}>
          <Ionicons
            name="search"
            size={20}
            color="#888"
            style={{ marginHorizontal: 10 }}
          />
          <TextInput
            value={searchText}
            onChangeText={SearchHandler}
            style={styles.inputSearch}
            placeholder="Search notes..."
            placeholderTextColor="#888"
          />
          {searchText.length > 0 && (
            <TouchableOpacity
              onPress={() => {
                setSearchText("");
                SearchHandler("");
              }}
            >
              <Ionicons
                name="close-circle"
                size={22}
                color="#888"
                style={{ marginHorizontal: 10 }}
              />
            </TouchableOpacity>
          )}
        </ThemedView>
      )}

      {/* Notes List */}
      <ScrollView style={{ width: "100%", marginBottom: 10 }}>
        {notes
          .slice()
          .reverse()
          .map((note) => (
            <TouchableOpacity
              onPress={() => onPressHandler(note.id)}
              key={note.id}
              onLongPress={() => DeleteHandler(note.id)}
            >
              <ThemedView style={styles.noteCard}>
                <ThemedText style={{ fontSize: 18, fontWeight: "bold" }}>
                  {note.title}
                </ThemedText>
                <ThemedText style={{ marginTop: 10 }}>
                  {note.content.split("\n")[0].slice(0, 30)}...
                </ThemedText>
              </ThemedView>
            </TouchableOpacity>
          ))}

        {notes.length === 0 && (
          <ThemedView style={styles.emptyContainer}>
            <ThemedText style={styles.emptyText}>No notes found</ThemedText>
          </ThemedView>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  header: {
    width: "100%",
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  noteCard: {
    width: "100%",
    padding: 20,
    borderBottomWidth: 1,
    borderRadius: 10,
    marginTop: 10,
    borderColor: "#ccc",
  },
  // Search Box
  searchBoxContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "90%",
    alignSelf: "center",
    borderRadius: 20,
    paddingHorizontal: 5,
    marginBottom: 10,
    height: 45,
    backgroundColor: "#f0f0f0", // This will automatically match light/dark with ThemedView
  },
  inputSearch: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 5,
    color: "#000",
  },
  plusIcon: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    bottom: 40,
    right: 40,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#4CAF50",
    zIndex: 1000,
    elevation: 5,
  },
  MainplusIcon: {
    fontSize: 40,
    color: "#fff",
    textAlign: "center",
    lineHeight: 60, // perfect vertical centering
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: "#888",
  },
});
