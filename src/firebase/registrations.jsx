import {
  collection, addDoc, getDocs, doc, updateDoc, deleteDoc,
  query, orderBy, where, serverTimestamp, onSnapshot
} from 'firebase/firestore';
import { db } from './config';

const COLLECTION = 'registrations';

export async function addRegistration(data) {
  return await addDoc(collection(db, COLLECTION), {
    ...data,
    status: 'New Inquiry',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateRegistration(id, data) {
  const ref = doc(db, COLLECTION, id);
  return await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
}

export async function deleteRegistration(id) {
  return await deleteDoc(doc(db, COLLECTION, id));
}

export async function getRegistrations() {
  const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export function subscribeRegistrations(callback) {
  const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'));
  return onSnapshot(q, snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}

export async function getRegistrationsByStatus(status) {
  const q = query(
    collection(db, COLLECTION),
    where('status', '==', status),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
