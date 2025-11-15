# Button

Компонент обеспечивает консистентные CTA и действия.

## Варианты

```vue
<script setup lang="ts">
import { Button } from '@esprit/ui'
</script>

<template>
  <div class="space-x-4">
    <Button>Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="ghost">Text link</Button>
  </div>
</template>
```

## Размеры

```vue
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

## API

| Prop           | Тип                                   | По умолчанию | Описание                                       |
| -------------- | ------------------------------------- | ------------ | ---------------------------------------------- |
| `variant`      | `'primary' \| 'secondary' \| 'ghost'` | `primary`    | Окраска кнопки                                 |
| `size`         | `'sm' \| 'md' \| 'lg'`                | `md`         | Размер                                         |
| `isLoading`    | `boolean`                             | `false`      | Показывает индикатор загрузки, блокирует клики |
| `loadingLabel` | `string`                              | —            | ARIA-лейбл для состояния загрузки              |
| `block`        | `boolean`                             | `false`      | Растягивает кнопку во всю ширину               |
