import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Note, useNotesStore } from "@/store/noteSote";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TodoDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { notes, addNote, updateNote } = useNotesStore();
  const colorScheme = useColorScheme(); // Detect dark or light mode

  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const isDark = colorScheme === "dark";

  // Theme palette
  const themeColors = {
    background: isDark ? "#121212" : "#F9F9F9",
    card: isDark ? "#1E1E1E" : "#FFFFFF",
    text: isDark ? "#FFFFFF" : "#000000",
    border: isDark ? "#333333" : "#DDDDDD",
    accent: "#4CAF50",
    placeholder: isDark ? "#888888" : "#555555",
  };

  // Load note if ID exists
  useEffect(() => {
    if (id) {
      const numericId = Number(id);
      const existingNote = notes.find((note) => note.id === numericId);

      if (existingNote) {
        setTitle(existingNote.title);
        setContent(existingNote.content);
      } else {
        Alert.alert("Error", "Note not found!");
        router.back();
      }
    } else {
      setIsEdit(true); // New note → editable from the start
    }
  }, [id]);

  const handleToggleEdit = () => {
    setIsEdit((prev) => !prev);
  };

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert("Validation", "Title cannot be empty!");
      return;
    }

    if (id) {
      const numericId = Number(id);
      updateNote(numericId, { id: numericId, title, content });
      Alert.alert("Success", "Note updated successfully!");
    } else {
      const newNote: Note = {
        id: Date.now(),
        title,
        content,
      };
      addNote(newNote);
      Alert.alert("Success", "Note added successfully!");
    }

    setIsEdit(false);
    router.back();
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      <KeyboardAvoidingView
        style={{ flex: 1, width: "100%" }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Header */}
        <ThemedView
          style={[
            styles.header,
            {
              borderBottomColor: themeColors.border,
              backgroundColor: themeColors.card,
            },
          ]}
        >
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.iconButton}
          >
            <Ionicons name="arrow-back" size={26} color={themeColors.accent} />
          </TouchableOpacity>

          {/* Center Title */}
          <ThemedText style={[styles.headerTitle, { color: themeColors.text }]}>
            {id ? (isEdit ? "Edit Note" : "View Note") : "New Note"}
          </ThemedText>

          {/* Right Action Buttons */}
          <ThemedView style={styles.actionButtons}>
            {id && (
              <TouchableOpacity
                onPress={handleToggleEdit}
                style={styles.iconButton}
              >
                <Ionicons
                  name={isEdit ? "close" : "create-outline"}
                  size={26}
                  color={themeColors.accent}
                />
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={handleSave}
              style={styles.iconButton}
              disabled={!isEdit}
            >
              <Ionicons
                name="checkmark-done"
                size={28}
                color={isEdit ? themeColors.accent : themeColors.border}
              />
            </TouchableOpacity>
          </ThemedView>
        </ThemedView>

        {/* Editor Section */}
        <ThemedView style={styles.editorContainer}>
          <TextInput
            style={[
              styles.input,
              styles.titleInput,
              {
                color: themeColors.text,
                backgroundColor: themeColors.card,
                borderColor: themeColors.border,
              },
            ]}
            placeholder="Title"
            placeholderTextColor={themeColors.placeholder}
            editable={isEdit}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            multiline
            style={[
              styles.input,
              styles.contentInput,
              {
                color: themeColors.text,
                backgroundColor: themeColors.card,
                borderColor: themeColors.border,
              },
            ]}
            placeholder="Write your note..."
            placeholderTextColor={themeColors.placeholder}
            editable={isEdit}
            value={content}
            onChangeText={setContent}
          />
        </ThemedView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  // ====== HEADER ======
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  iconButton: {
    paddingHorizontal: 6,
  },
  actionButtons: {
    flexDirection: "row",
    alignItems: "center",
  },

  // ====== EDITOR ======
  editorContainer: {
    flex: 1,
    padding: 20,
  },
  input: {
    width: "100%",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
  },
  titleInput: {
    fontWeight: "600",
    fontSize: 18,
  },
  contentInput: {
    flex: 1,
    textAlignVertical: "top",
    fontSize: 16,
    lineHeight: 22,
  },
});
