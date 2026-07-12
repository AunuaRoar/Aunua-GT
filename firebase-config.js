// Aunua GT — Firebase Configuration
// This file must be loaded AFTER the three Firebase compat CDN scripts.

const firebaseConfig = {
  apiKey:            "AIzaSyCKDxYnKRCDOSZ3OOa4LeRcwqa2wluhpxc",
  authDomain:        "aunua-gt.firebaseapp.com",
  projectId:         "aunua-gt",
  storageBucket:     "aunua-gt.firebasestorage.app",
  messagingSenderId: "1095003583194",
  appId:             "1:1095003583194:web:145563d64f4f0276be6be3",
  measurementId:     "G-TVLSNDR8Q7"
};

if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);

// Shared globals used by every page
const auth = firebase.auth();
const db   = firebase.firestore();
