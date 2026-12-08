/**
 * Checks firestore.rules against the local emulator, as an anonymous visitor.
 * Run with `yarn test:rules` (starts and stops the emulator for you).
 */
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { initializeApp as initAdmin } from 'firebase-admin/app'
import { getFirestore as getAdminDb } from 'firebase-admin/firestore'
import { deleteApp, initializeApp } from 'firebase/app'
import {
  collection,
  connectFirestoreEmulator,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  setDoc,
  where,
} from 'firebase/firestore'

const projectId = 'demo-portfolio'
const host = process.env.FIRESTORE_EMULATOR_HOST
if (!host) throw new Error('Run these tests through `yarn test:rules` so the emulator is running.')

const clientApp = initializeApp({ projectId, apiKey: 'demo-key' }, 'visitor')
const visitor = getFirestore(clientApp)
const [hostname, port] = host.split(':')
connectFirestoreEmulator(visitor, hostname, Number(port))

const denied = { code: 'permission-denied' }

before(async () => {
  // Start from a clean database, then add test data with the Admin SDK (bypasses rules).
  await fetch(`http://${host}/emulator/v1/projects/${projectId}/databases/(default)/documents`, {
    method: 'DELETE',
  })
  initAdmin({ projectId })
  const admin = getAdminDb()
  await admin.doc('profile/main').set({ name: 'Test' })
  await admin.doc('skills/react').set({ name: 'React', category: 'framework' })
  await admin.doc('projects/live').set({ title: 'Live', published: true, order: 1 })
  await admin.doc('projects/draft').set({ title: 'Draft', published: false, order: 2 })
})

after(() => deleteApp(clientApp))

test('anyone can read the profile and skills', async () => {
  assert.equal((await getDoc(doc(visitor, 'profile/main'))).data()?.name, 'Test')
  assert.equal((await getDocs(collection(visitor, 'skills'))).size, 1)
})

test('anyone can list published projects', async () => {
  const q = query(collection(visitor, 'projects'), where('published', '==', true))
  const titles = (await getDocs(q)).docs.map((d) => d.data().title)
  assert.deepEqual(titles, ['Live'])
})

test('visitors cannot read a draft project', async () => {
  await assert.rejects(getDoc(doc(visitor, 'projects/draft')), denied)
})

test('visitors cannot list projects without the published filter', async () => {
  await assert.rejects(getDocs(collection(visitor, 'projects')), denied)
})

test('visitors cannot write anything', async () => {
  await assert.rejects(setDoc(doc(visitor, 'profile/main'), { name: 'Hacked' }), denied)
  await assert.rejects(setDoc(doc(visitor, 'skills/x'), { name: 'X' }), denied)
  await assert.rejects(setDoc(doc(visitor, 'projects/x'), { published: true }), denied)
})

test('unknown collections are closed', async () => {
  await assert.rejects(getDocs(collection(visitor, 'secrets')), denied)
})
