import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getNotes, createNote, deleteNote, updateNote } from '@/api/notesAPI.js'

const couleurs = ['#fef08a', '#86efac', '#93c5fd', '#f9a8d4', '#fdba74']
function couleurAleatoire() {
  return couleurs[Math.floor(Math.random() * couleurs.length)]
}

export const usePostItStore = defineStore('postit', () => {
  const postits = ref([])

 async function chargerPostits() {
  const notes = await getNotes()
  postits.value = notes
    .map(note => ({
      id: note._id,
      titre: note.title,
      contenu: note.content[0] || '',
      couleur: couleurAleatoire(),
      createdAt: note.createdAt,
      updatedAt: note.updatedAt
    }))
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
}

  async function ajouterPostIt(titre, contenu) {
    await createNote(titre, contenu)
    await chargerPostits()
  }

  async function supprimerPostIt(id) {
    await deleteNote(id)
    await chargerPostits()
  }

  async function modifierPostIt(id, titre, contenu) {
    await updateNote(id, titre, contenu)
    await chargerPostits()
  }

  return { postits, chargerPostits, ajouterPostIt, supprimerPostIt, modifierPostIt }
})
