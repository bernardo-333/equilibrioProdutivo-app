// Único arquivo que conhece o SDK do Firebase. O resto do app usa só o que ele exporta.
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { getDatabase, onValue, ref, set, update } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyBIlCbxhxEucKdBNyMWEwRuFOpEo0dVQx8",
  authDomain: "equilibrioprodutivo-app.firebaseapp.com",
  databaseURL: "https://equilibrioprodutivo-app-default-rtdb.firebaseio.com",
  projectId: "equilibrioprodutivo-app",
  storageBucket: "equilibrioprodutivo-app.firebasestorage.app",
  messagingSenderId: "785521986199",
  appId: "1:785521986199:web:449d7fe7979e0aad8db7d2",
  measurementId: "G-2FZ69XYWZJ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

export const onUserChanged = (callback) => onAuthStateChanged(auth, callback);
export const getCurrentUser = () => auth.currentUser;
export const login = () => signInWithPopup(auth, new GoogleAuthProvider());
export const logout = () => signOut(auth);

export const backend = {
  // Devolve a função que encerra a escuta
  listen: (path, onData, onError) => onValue(ref(database, path), onData, onError),
  set: (path, value) => set(ref(database, path), value),
  update: (path, value) => update(ref(database, path), value)
};
