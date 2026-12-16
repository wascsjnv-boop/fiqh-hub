// إعدادات مشروع Firebase الخاص بالاختبارات
const firebaseConfig = {
  apiKey: "AIzaSyDfE1bJZJamqW4p7kKoOvW13qEY3XudHFw",
  authDomain: "exams-96425.firebaseapp.com",
  projectId: "exams-96425",
  storageBucket: "exams-96425.firebasestorage.app",
  messagingSenderId: "653341634950",
  appId: "1:653341634950:web:bb6a409d495993d564fc07"
};

// تهيئة Firebase و Firestore
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
