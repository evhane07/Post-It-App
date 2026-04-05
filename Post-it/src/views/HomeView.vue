<template>
  <div class="home">
    <h1>Mes Post-Its</h1>

    <div class="notes-grid">
      <div
        v-for="postit in store.postits"
        :key="postit.id"
        class="postit"
        :style="{ backgroundColor: postit.couleur }"
      >

        <h2>{{ postit.titre }}</h2>

        <p>{{ postit.contenu }}</p>
        <button class="voir-btn" @click="$router.push('/note/' + postit.id)">→</button>
        <div class="dates">
  <span>Ajouté le {{ formatDate(postit.createdAt) }}</span>
  <span v-if="postit.updatedAt !== postit.createdAt">
    Modifié le {{ formatDate(postit.updatedAt) }}
  </span>
</div>

      </div>
    </div>

    <button class="add-btn" @click="afficherFormulaire = !afficherFormulaire">
      Ajouter un post-it +
    </button>

    <div v-if="afficherFormulaire" class="formulaire">
      <input v-model="nouveauTitre" placeholder="Titre..." />
      <textarea v-model="nouveauContenu" placeholder="Contenu..." />
      <div class="couleurs">
        <span
          v-for="c in couleurs"
          :key="c"
          :style="{ backgroundColor: c }"
          :class="{ active: couleurChoisie === c }"
          @click="couleurChoisie = c"
        />
      </div>
      <button @click="ajouter">Créer</button>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usePostItStore } from '@/stores/postit'

const store = usePostItStore()

const afficherFormulaire = ref(false)
const nouveauTitre = ref('')
const nouveauContenu = ref('')
const couleurs = ['#fef08a', '#86efac', '#93c5fd', '#f9a8d4', '#fdba74']
const couleurChoisie = ref('#fef08a')

onMounted(() => {
  store.chargerPostits()
})

function ajouter() {
  if (!nouveauTitre.value.trim()) return
  store.ajouterPostIt(nouveauTitre.value, nouveauContenu.value, couleurChoisie.value)
  nouveauTitre.value = ''
  nouveauContenu.value = ''
  afficherFormulaire.value = false
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('fr-FR') + ' ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

</script>

<style scoped>
.home {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
h1 { margin-bottom: 30px; }
.notes-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 40px;
}

.postit {
  width: 160px;
  min-height: 160px;
  padding: 15px;
  padding-bottom: 60px;
  border-radius: 4px;
  box-shadow: 3px 3px 8px rgba(0,0,0,0.2);
  position: relative;
  word-break: break-word;
  -webkit-line-clamp: 4;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}

.postit:hover {
  transform: translateY(-6px) rotate(1deg);
  box-shadow: 6px 10px 20px rgba(0,0,0,0.25);
}

h2 {/* une boîte flexible spéciale */
  display: -webkit-box;

  /*orientation verticale */
  -webkit-box-orient: vertical;

  /* Nombre de lignes maximum */
  -webkit-line-clamp: 4;

  /*pour masquer le surplus */
  overflow: hidden;

  /*évite de couper les mots en plein milieu */
  word-break: break-word;}

.postit h2 { font-size: 14px;
  color:black;
  margin: 0 0 8px;
  font-weight: 700;
  -webkit-line-clamp: 4;
 }

.postit p { font-size: 12px; color: #000000; margin: 0; display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.6;
  font-size: 14px;
  margin-top: 10px;
}

.voir-btn {
  position: absolute;
  bottom: 10px;
  right: 10px;
  background: white;
  border: none;
  border-radius: 4px;
  padding: 4px 8px;
  cursor: pointer;
  display: flex;

}

.voir-btn:hover {background:#aaa}
.actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 20px;
}

.add-btn {
  padding: 10px 20px;
  background: none;
  border: 2px dashed #aaa;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  color: #555;
  display: flex;
}

.formulaire {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 300px;
}

input, textarea {
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
}

textarea { height: 80px; resize: none; }
.couleurs { display: flex; gap: 8px; }
.couleurs span {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid transparent;
}

.couleurs span.active { border-color: #333; }
button[type="button"], .formulaire button {
  padding: 8px;
  background: #333;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.dates {
  font-size: 10px;
  color: #272525;
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

/* pour l'intéractivité*/
@media (max-width: 600px) {
  .home {
    padding: 12px;
  }

  .notes-grid {
    justify-content: center;
  }

  .postit {
    width: 140px;
    min-height: 140px;
  }

  .add-btn {
    width: 100%;
    justify-content: center;
  }

  .formulaire {
    max-width: 100%;
    width: 100%;
  }
}

</style>
