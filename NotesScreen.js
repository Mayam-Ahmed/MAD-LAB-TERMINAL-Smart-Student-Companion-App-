// src/screens/NotesScreen.js
import React, { useState, useEffect } from "react";
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Alert, Modal, KeyboardAvoidingView, Platform, ActivityIndicator,
} from "react-native";
import {
  collection, addDoc, deleteDoc, doc,
  onSnapshot, query, orderBy, serverTimestamp,
} from "firebase/firestore";
import { Ionicons } from "@expo/vector-icons";
import { db } from "../config/firebase";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";
import { COLORS } from "../config/theme";
import Header from "../components/Header";
import Card from "../components/Card";
import AppInput from "../components/AppInput";
import AppButton from "../components/AppButton";

export default function NotesScreen() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "users", user.uid, "notes"),
      orderBy("timestamp", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setNotes(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    }, (err) => {
      console.error(err);
      setLoading(false);
    });
    return unsub;
  }, [user]);

  const addNote = async () => {
    if (!title.trim()) { Alert.alert("Error", "Title is required."); return; }
    if (!description.trim()) { Alert.alert("Error", "Description is required."); return; }
    setSaving(true);
    try {
      await addDoc(collection(db, "users", user.uid, "notes"), {
        title: title.trim(),
        description: description.trim(),
        timestamp: serverTimestamp(),
      });
      setTitle("");
      setDescription("");
      setModalVisible(false);
    } catch (e) {
      Alert.alert("Error", "Failed to save note.");
    }
    setSaving(false);
  };

  const deleteNote = (id) => {
    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete", style: "destructive",
        onPress: async () => {
          try {
            await deleteDoc(doc(db, "users", user.uid, "notes", id));
          } catch (e) {
            Alert.alert("Error", "Failed to delete note.");
          }
        },
      },
    ]);
  };

  const formatTime = (ts) => {
    if (!ts) return "Just now";
    const d = ts.toDate();
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const renderNote = ({ item }) => (
    <Card>
      <View style={styles.noteHeader}>
        <View style={styles.noteIcon}>
          <Ionicons name="document-text" size={20} color={COLORS.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.noteTitle, { color: theme.text }]}>{item.title}</Text>
          <Text style={[styles.noteTime, { color: theme.subText }]}>{formatTime(item.timestamp)}</Text>
        </View>
        <TouchableOpacity onPress={() => deleteNote(item.id)} style={styles.deleteBtn}>
          <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
        </TouchableOpacity>
      </View>
      <Text style={[styles.noteDesc, { color: theme.subText }]}>{item.description}</Text>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Header title="My Notes" subtitle={`${notes.length} note${notes.length !== 1 ? "s" : ""}`} />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={renderNote}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="document-outline" size={60} color={theme.subText} />
              <Text style={[styles.emptyText, { color: theme.subText }]}>No notes yet</Text>
              <Text style={[styles.emptySub, { color: theme.subText }]}>Tap + to add your first note</Text>
            </View>
          }
        />
      )}

      {/* FAB */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: COLORS.primary }]}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>

      {/* Add Note Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <KeyboardAvoidingView style={styles.modalOverlay} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <View style={[styles.modalCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>Add Note</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={theme.subText} />
              </TouchableOpacity>
            </View>
            <AppInput label="Title" value={title} onChangeText={setTitle} placeholder="Note title..." />
            <AppInput
              label="Description"
              value={description}
              onChangeText={setDescription}
              placeholder="Write your note here..."
              multiline
              numberOfLines={5}
            />
            <AppButton title="Save Note" onPress={addNote} loading={saving} />
            <AppButton title="Cancel" onPress={() => setModalVisible(false)} outline color={COLORS.danger} />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 16, paddingBottom: 100 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  noteHeader: { flexDirection: "row", alignItems: "flex-start", marginBottom: 8 },
  noteIcon: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: COLORS.primary + "20",
    alignItems: "center", justifyContent: "center", marginRight: 10,
  },
  noteTitle: { fontSize: 15, fontWeight: "700" },
  noteTime: { fontSize: 12, marginTop: 2 },
  noteDesc: { fontSize: 14, lineHeight: 20, marginTop: 4 },
  deleteBtn: { padding: 4 },
  empty: { alignItems: "center", justifyContent: "center", paddingTop: 80 },
  emptyText: { fontSize: 18, fontWeight: "700", marginTop: 16 },
  emptySub: { fontSize: 14, marginTop: 4 },
  fab: {
    position: "absolute", right: 24, bottom: 24,
    width: 60, height: 60, borderRadius: 30,
    alignItems: "center", justifyContent: "center",
    shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  modalOverlay: {
    flex: 1, backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  modalCard: {
    borderRadius: 24, borderWidth: 1, padding: 24,
    borderBottomLeftRadius: 0, borderBottomRightRadius: 0,
  },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  modalTitle: { fontSize: 20, fontWeight: "800" },
});
