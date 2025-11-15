# Modal

Модальное окно поддерживает `slots` для `header`, `default` и `footer`, а также управляется через `v-model`.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Modal, Button } from '@esprit/ui'

const open = ref(false)

const onConfirm = () => {
  // подтвердили действие
  open.value = false
}

const onClose = () => {
  console.log('Modal closed')
}
</script>

<template>
  <Button @click="open = true">Open modal</Button>
  <Modal v-model="open" title="Approval" @confirm="onConfirm" @close="onClose">
    <p>Подтвердите действие.</p>
  </Modal>
</template>
```

## Emits

| Событие             | Аргументы | Описание                                                          |
| ------------------- | --------- | ----------------------------------------------------------------- |
| `update:modelValue` | `boolean` | Двунаправленное связывание состояния (используется `defineModel`) |
| `close`             | `void`    | Пользователь закрыл модальное окно                                |
| `confirm`           | `void`    | Пользователь подтвердил действие                                  |
