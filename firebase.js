const firebaseConfig = {
  apiKey: "AIzaSyDgR0MM1liW7kuoOicOoTC1XWKCGSQLxa8",
  authDomain: "task-hive-db847.firebaseapp.com",
  projectId: "task-hive-db847",
  storageBucket: "task-hive-db847.firebasestorage.app",
  messagingSenderId: "628619500458",
  appId: "1:628619500458:web:f7eb8f42aa5db7485ce9d3",
  measurementId: "G-GMJ30RHB7V"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();
const auth = firebase.auth();