/**
 * Checks firestore.rules against the local emulator, as a visitor, a signed-in
 * stranger and an admin. Run with `yarn test:rules` (starts and stops the emulator).
 */
import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import { initializeApp as initAdmin } from 'firebase-admin/app'
import { getFirestore as getAdminDb } from 'firebase-admin/firestore'
import { deleteApp, initializeApp, type FirebaseApp } from 'firebase/app'
import {
  collection,
  connectFirestoreEmulator,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  setDoc,
  updateDoc,
  where,
  type Firestore,
} from 'firebase/firestore'

const projectId = 'demo-portfolio'
const host = process.env.FIRESTORE_EMULATOR_HOST
if (!host) throw new Error('Run these tests through `yarn test:rules` so the emulator is running.')
const [hostname, port] = host.split(':')

const apps: FirebaseApp[] = []

/** A Firestore client acting as a visitor (no uid) or as a signed-in user. */
function clientAs(uid?: string): Firestore {
  const app = initializeApp({ projectId, apiKey: 'demo-key' }, uid ?? 'visitor')
  apps.push(app)
  const db = getFirestore(app)
  connectFirestoreEmulator(db, hostname, Number(port), uid ? { mockUserToken: { sub: uid } } : {})
  return db
}

const visitor = clientAs()
const stranger = clientAs('stranger-uid')
const admin = clientAs('admin-uid')

const denied = { code: 'permission-denied' }

const validProject = {
  title: 'New project',
  slug: 'new-project',
  summary: 'Summary',
  description: 'Problem\n\nBuilt',
  whatILearned: ['A lesson'],
  skillIds: ['react'],
  repoUrls: [{ label: 'Repo', url: 'https://github.com/x/y' }],
  images: [],
  status: 'finished',
  featured: false,
  order: 5,
  startDate: '2025-01',
  published: false,
}

before(async () => {
  // Start from a clean database, then add test data with the Admin SDK (bypasses rules).
  await fetch(`http://${host}/emulator/v1/projects/${projectId}/databases/(default)/documents`, {
    method: 'DELETE',
  })
  initAdmin({ projectId })
  const db = getAdminDb()
  await db.doc('admins/admin-uid').set({ email: 'admin@example.com' })
  await db.doc('profile/main').set({ name: 'Test' })
  await db.doc('skills/react').set({ name: 'React', category: 'framework' })
  await db
    .doc('projects/live')
    .set({ ...validProject, title: 'Live', slug: 'live', published: true })
  await db.doc('projects/draft').set({ ...validProject, title: 'Draft', slug: 'draft' })
})

after(() => Promise.all(apps.map((app) => deleteApp(app))))

describe('visitors', () => {
  test('can read the profile and skills', async () => {
    assert.equal((await getDoc(doc(visitor, 'profile/main'))).data()?.name, 'Test')
    assert.equal((await getDocs(collection(visitor, 'skills'))).size, 1)
  })

  test('can list published projects only', async () => {
    const q = query(collection(visitor, 'projects'), where('published', '==', true))
    assert.deepEqual(
      (await getDocs(q)).docs.map((d) => d.id),
      ['live'],
    )
  })

  test('cannot read drafts or list projects without the published filter', async () => {
    await assert.rejects(getDoc(doc(visitor, 'projects/draft')), denied)
    await assert.rejects(getDocs(collection(visitor, 'projects')), denied)
  })

  test('cannot write anything', async () => {
    await assert.rejects(setDoc(doc(visitor, 'profile/main'), { name: 'Hacked' }), denied)
    await assert.rejects(setDoc(doc(visitor, 'skills/x'), { name: 'X' }), denied)
    await assert.rejects(setDoc(doc(visitor, 'projects/x'), validProject), denied)
  })

  test('cannot read the admin list or unknown collections', async () => {
    await assert.rejects(getDoc(doc(visitor, 'admins/admin-uid')), denied)
    await assert.rejects(getDocs(collection(visitor, 'secrets')), denied)
  })
})

describe('signed-in users who are not admins', () => {
  test('cannot write or read drafts', async () => {
    await assert.rejects(setDoc(doc(stranger, 'projects/x'), validProject), denied)
    await assert.rejects(getDoc(doc(stranger, 'projects/draft')), denied)
  })

  test('can check their own admin status, but not make themselves admin', async () => {
    assert.equal((await getDoc(doc(stranger, 'admins/stranger-uid'))).exists(), false)
    await assert.rejects(getDoc(doc(stranger, 'admins/admin-uid')), denied)
    await assert.rejects(setDoc(doc(stranger, 'admins/stranger-uid'), { email: 'x' }), denied)
  })
})

describe('admins', () => {
  test('can see they are an admin and list all projects, drafts included', async () => {
    assert.equal((await getDoc(doc(admin, 'admins/admin-uid'))).exists(), true)
    assert.equal((await getDocs(collection(admin, 'projects'))).size, 2)
  })

  test('can create, publish and delete a valid project', async () => {
    await setDoc(doc(admin, 'projects/new'), validProject)
    await updateDoc(doc(admin, 'projects/new'), { published: true })
    await deleteDoc(doc(admin, 'projects/new'))
  })

  test('can save a project with screenshots', async () => {
    const images = [
      { src: '/projects/new-project/cover.webp', alt: 'Dashboard overview' },
      { src: 'https://example.com/shot.webp', alt: 'Detail view' },
    ]
    await setDoc(doc(admin, 'projects/with-images'), { ...validProject, images })
    await deleteDoc(doc(admin, 'projects/with-images'))
  })

  test('can save a project with Dutch texts', async () => {
    const nl = {
      title: 'Nieuw project',
      summary: 'Samenvatting',
      description: 'Probleem\n\nGebouwd',
      whatILearned: ['Een les'],
      imageAlts: ['Overzicht van het dashboard'],
    }
    await setDoc(doc(admin, 'projects/with-dutch'), { ...validProject, nl })
    await setDoc(doc(admin, 'projects/with-dutch'), {
      ...validProject,
      nl: { summary: 'Enkel dit' },
    })
    await deleteDoc(doc(admin, 'projects/with-dutch'))
  })

  test('can save the Dutch About page', async () => {
    await setDoc(doc(admin, 'profile/about-nl'), { intro: 'Hallo' })
    await assert.rejects(setDoc(doc(visitor, 'profile/about-nl'), { intro: 'Hacked' }), denied)
    assert.equal((await getDoc(doc(visitor, 'profile/about-nl'))).data()?.intro, 'Hallo')
  })

  test('cannot save invalid Dutch texts', async () => {
    const bad = [
      { ...validProject, nl: 'Nederlands' },
      { ...validProject, nl: { slug: 'andere-slug' } },
      { ...validProject, nl: { title: 'x'.repeat(121) } },
      { ...validProject, nl: { whatILearned: 'geen lijst' } },
      { ...validProject, nl: { imageAlts: Array(11).fill('alt') } },
    ]
    for (const project of bad) {
      await assert.rejects(setDoc(doc(admin, 'projects/bad'), project), denied)
    }
  })

  test('cannot save an invalid project', async () => {
    const bad = [
      { ...validProject, title: '' },
      { ...validProject, slug: 'Not A Slug' },
      { ...validProject, status: 'done' },
      { ...validProject, startDate: '2025-13' },
      { ...validProject, published: 'yes' },
      { ...validProject, images: ['/projects/x.webp'] },
      { ...validProject, images: [{ src: '/projects/x.webp', alt: '' }] },
      { ...validProject, images: [{ src: 'javascript:alert(1)', alt: 'x' }] },
      { ...validProject, images: [{ src: '/a.webp', alt: 'ok' }, { src: '/b.webp' }] },
      { ...validProject, images: Array(11).fill({ src: '/a.webp', alt: 'a' }) },
    ]
    for (const project of bad) {
      await assert.rejects(setDoc(doc(admin, 'projects/bad'), project), denied)
    }
  })

  test('cannot change the admin list from the browser', async () => {
    await assert.rejects(setDoc(doc(admin, 'admins/stranger-uid'), { email: 'x' }), denied)
  })
})
