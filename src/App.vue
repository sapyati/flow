<script setup lang="ts">
import { ref, onMounted } from 'vue'

const backgroundImage = ref<string>('')
const showUploader = ref<boolean>(false)
const fileInput = ref<HTMLInputElement | null>(null)

// Load saved background on mount
onMounted(async () => {
  try {
    const result = await chrome.storage.local.get(['backgroundImage'])
    if (result.backgroundImage) {
      backgroundImage.value = result.backgroundImage
    } else {
      showUploader.value = true
    }
  } catch (error) {
    console.error('Error loading background:', error)
    showUploader.value = true
  }
})

const handleFileSelect = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (!file) return
  
  if (!file.type.startsWith('image/')) {
    alert('Please select a valid image file')
    return
  }
  
  const reader = new FileReader()
  reader.onload = async (e) => {
    const base64Image = e.target?.result as string
    
    try {
      await chrome.storage.local.set({ backgroundImage: base64Image })
      backgroundImage.value = base64Image
      showUploader.value = false
    } catch (error) {
      console.error('Error saving background:', error)
      alert('Failed to save image. Please try again.')
    }
  }
  
  reader.readAsDataURL(file)
}

const triggerFileInput = () => {
  fileInput.value?.click()
}

const changeBackground = () => {
  showUploader.value = true
}
</script>

<template>
  <div class="container" :style="{ backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none' }">
    <div v-if="showUploader" class="upload-overlay">
      <div class="upload-card">
        <h1>Welcome to Your New Tab</h1>
        <p>Choose a background image to personalize your new tab page</p>
        
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          @change="handleFileSelect"
          style="display: none"
        />
        
        <button @click="triggerFileInput" class="upload-button">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
          Select Image
        </button>
        
        <p class="hint">Recommended: 1920x1080 or higher resolution</p>
      </div>
    </div>
    
    <button v-if="!showUploader && backgroundImage" @click="changeBackground" class="change-button">
      Change Background
    </button>
  </div>
</template>

<style scoped>
.container {
  width: 100vw;
  height: 100vh;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-color: #1a1a1a;
  position: relative;
}

.upload-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
}

.upload-card {
  background: rgba(255, 255, 255, 0.95);
  padding: 3rem;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  text-align: center;
  max-width: 500px;
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.upload-card h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: #1a1a1a;
  font-weight: 600;
}

.upload-card p {
  color: #666;
  margin-bottom: 2rem;
  font-size: 1rem;
}

.upload-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2.5rem;
  font-size: 1.1rem;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  transition: transform 0.2s, box-shadow 0.2s;
  font-weight: 500;
}

.upload-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
}

.upload-button:active {
  transform: translateY(0);
}

.hint {
  margin-top: 1rem;
  font-size: 0.85rem;
  color: #999;
}

.change-button {
  position: absolute;
  bottom: 2rem;
  right: 2rem;
  background: rgba(255, 255, 255, 0.9);
  color: #1a1a1a;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  transition: all 0.2s;
  backdrop-filter: blur(10px);
}

.change-button:hover {
  background: rgba(255, 255, 255, 1);
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.change-button:active {
  transform: translateY(0);
}
</style>