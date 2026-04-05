<template>
  <div class="note-page">
    <button class="back-btn" @click="$router.push('/')">← Retour à mes postits</button>
    <div v-if="postit" class="postit-detail" :style="{ backgroundColor: postit.couleur }">

      <div v-if="!modeEdition">
        <h1>{{ postit.titre }}</h1>
        <div class="dates">
  <!-- <span>Ajouté le {{ formatDate(postit.createdAt) }}</span> .. pour affiche la date d'ajout et de modif sur la page de detail du post-it
  <span v-if="postit.updatedAt !== postit.createdAt">
    Modifié le {{ formatDate(postit.updatedAt) }}
  </span> -->
</div>
        <p v-for="(ligne, index) in postit.contenu" :key="index">{{ ligne }}</p>
        <div class="actions">
          <button class="edit-btn" @click="activerEdition">✏️</button>
          <button class="delete-btn" @click="supprimer">🗑️</button>
        </div>
      </div>

      <div v-else class="formulaire-edition">
        <input v-model="titreEdite" placeholder="Titre..." />
        <textarea v-model="contenuEdite" placeholder="Contenu..." />
        <div class="actions">
          <button class="save-btn" @click="modifier">✅</button>
          <button class="cancel-btn" @click="modeEdition = false">❌</button>
        </div>
      </div>

    </div>
    <div v-else>
      <p>Chargement...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePostItStore } from '@/stores/postit'
import { getNote } from '@/api/notesAPI.js'

const route = useRoute()
const router = useRouter()
const store = usePostItStore()

const postit = ref(null)
const modeEdition = ref(false)
const titreEdite = ref('')
const contenuEdite = ref('')

const couleurs = ['#fef08a', '#86efac', '#93c5fd', '#f9a8d4', '#fdba74']
function couleurAleatoire() {
  return couleurs[Math.floor(Math.random() * couleurs.length)]
}

onMounted(async () => {
  const data = await getNote(route.params.id)
  postit.value = {
    id: data._id,
    titre: data.title,
    contenu: data.content,
    couleur: couleurAleatoire()
  }
})

function activerEdition() {
  titreEdite.value = postit.value.titre
  contenuEdite.value = postit.value.contenu[0] || ''
  modeEdition.value = true
}

async function supprimer() {
  await store.supprimerPostIt(postit.value.id)
  router.push('/')
}

async function modifier() {
  await store.modifierPostIt(postit.value.id, titreEdite.value, contenuEdite.value)
  postit.value.titre = titreEdite.value
  postit.value.contenu = [contenuEdite.value]
  modeEdition.value = false
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('fr-FR') + ' ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}
</script>

<style scoped>
.note-page {
  max-width: 700px;
  margin: 0 auto;
  padding: 20px;
  overflow-wrap: break-word;
  hyphens: auto;
}
.back-btn {
  background: #333;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  cursor: pointer;
  margin-bottom: 30px;
  font-size: 14px;
}
.back-btn:hover { background: #555; }
.postit-detail {
  border-radius: 4px;
  padding: 40px;
  box-shadow: 4px 4px 12px rgba(0,0,0,0.2);
  text-align: center;
  overflow: hidden;
}
.postit-detail h1 {
  font-size: 24px;
  margin-bottom: 24px;
  color: #000000;
}
.postit-detail p {
  font-size: 15px;
  line-height: 1.8;
  color: #000000;
}
.delete-btn {
  margin-top: 20px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  cursor: pointer;
  font-size: 14px;
}
.delete-btn:hover { background: #af3b2e; }
.actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 20px;
}
.edit-btn {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 20px;
  background-color: #ffea00;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  cursor: pointer;
  font-size: 14px;
}
.edit-btn:hover { background: #bab152; }
.formulaire-edition {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.formulaire-edition input,
.formulaire-edition textarea {
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
  width: 100%;
  box-sizing: border-box;
}
.formulaire-edition textarea { height: 120px; resize: none; }
.save-btn {
  background: #2ecc71;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  cursor: pointer;
  font-size: 14px;
}
.save-btn:hover { background: #27ae60; }
.cancel-btn {
  background: #e74c3c;

  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  cursor: pointer;
  font-size: 14px;
}
.cancel-btn:hover { background: #e70a0a; }

/* pour l'intéractivité*/
@media (max-width: 600px) {
  .note-page {
    padding: 12px;
  }

  .postit-detail {
    padding: 20px;
  }

  .postit-detail h1 {
    font-size: 18px;
  }

  .postit-detail p {
    font-size: 13px;
  }

  .formulaire-edition input,
  .formulaire-edition textarea {
    font-size: 13px;
  }

  .actions {
    flex-direction: row;
    flex-wrap: wrap;
  }
}
</style>
