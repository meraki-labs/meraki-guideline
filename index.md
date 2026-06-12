---
layout: page
---

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  const lang = (navigator.language || 'en').toLowerCase()
  window.location.href = lang.startsWith('vi')
    ? '/vi/getting-started/'
    : '/en/getting-started/'
})
</script>
