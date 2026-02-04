import React, { useState } from "react";
import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

const styles = {
  container: {
    maxWidth: 400,
    margin: "80px auto",
    padding: 20,
    borderRadius: 10,
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
  },
  textarea: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    height: 80,
  },
  button: {
    width: "100%",
    padding: 12,
    backgroundColor: "#0a7cff",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
};

function App() {
  const [userId, setUserId] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  const sendNotification = async () => {
    if (!userId || !title || !body) {
      alert("Fill all fields");
      return;
    }

    setLoading(true);

    try {
      // 👉 users/{userId}/notifications/{notificationId}
      const notificationsRef = collection(
        db,
        "users",
        userId,
        "notifications"
      );

      await addDoc(notificationsRef, {
        title: title,
        body: body,
        createdAt: serverTimestamp(),
        isRead: false,
      });

      alert("✅ Notification created for user");

      setTitle("");
      setBody("");
      setUserId("");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to create notification");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h2>🔔 Admin Notification Panel</h2>

      <input
        placeholder="User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Notification Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={styles.input}
      />

      <textarea
        placeholder="Notification Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        style={styles.textarea}
      />

      <button
        onClick={sendNotification}
        disabled={loading}
        style={styles.button}
      >
        {loading ? "Sending..." : "Send Notification"}
      </button>
    </div>
  );
}

export default App;
