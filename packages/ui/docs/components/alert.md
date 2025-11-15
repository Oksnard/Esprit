# Alert

Лёгкий компонент уведомлений для отображения информационных, успешных или ошибочных сообщений.

```vue
<script setup lang="ts">
import { Alert } from '@esprit/ui'
</script>

<template>
  <Alert variant="warning" dismissible @close="handleDismiss">
    <template #icon>
      <WarningIcon />
    </template>
    Неверный пароль. Попробуйте ещё раз.
  </Alert>
</template>
```

## Props

| Имя           | Тип                                           | По умолчанию | Описание                               |
| ------------- | --------------------------------------------- | ------------ | -------------------------------------- |
| `variant`     | `'info' \| 'success' \| 'warning' \| 'error'` | `info`       | Цветовая схема                         |
| `message`     | `string`                                      | `''`         | Текст уведомления (если нет `slot`)    |
| `dismissible` | `boolean`                                     | `false`      | Показывать кнопку закрытия             |
| `closeLabel`  | `string`                                      | `Закрыть`    | Подпись для кнопки                     |
| `icon`        | `Component`                                   | `null`       | Пользовательская иконка (если не slot) |

## Slots

- `default` — произвольный контент вместо `message`
- `icon` — замена стандартной иконки
