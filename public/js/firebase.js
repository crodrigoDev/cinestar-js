import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getFirestore, collection, query, where, orderBy, getDocs} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyC6aMh0paED_nm96FnvYjuoI5zk7APA_Pc",
    authDomain: "cinestar-rodrigo.firebaseapp.com",
    projectId: "cinestar-rodrigo",
    storageBucket: "cinestar-rodrigo.firebasestorage.app",
    messagingSenderId: "651769740309",
    appId: "1:651769740309:web:6db3499d7af45868bba21c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export const cines = () => getDocs(query(collection(db, "cines"), orderBy('id')))
export const cine = (id) => getDocs(query(collection(db, "cines"), where('id', '==', `${id}`)))
export const peliculas = (id) => getDocs(query(collection(db, "peliculas"), where('idEstado', '==', `${id}`), orderBy('id')))
export const pelicula = (id) => getDocs(query(collection(db, "peliculas"), where('id', '==', `${id}`)))