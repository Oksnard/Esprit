export const ru = {
  app: {
    title: 'Esprit Support',
    nav: {
      tickets: 'Заявки',
      create: 'Создать заявку'
    },
    operator: {
      label: 'Оператор',
      roles: {
        admin: 'Администратор',
        agent: 'Агент'
      }
    },
    header: {
      subtitle: 'Служба поддержки',
      greeting: 'Привет, {name}',
      fallback: 'Добро пожаловать в центр поддержки'
    },
    actions: {
      refresh: 'Обновить данные',
      refreshing: 'Обновляем',
      logout: 'Выйти'
    },
    alerts: {
      sessionError: 'Не удалось загрузить данные. Попробуйте обновить страницу или повторить позже.'
    }
  },
  tickets: {
    queueLabel: 'Очередь',
    queueTitle: 'Активные заявки',
    empty: 'Все обращения обработаны. Обновите список, чтобы проверить новые.',
    loading: 'Загрузка данных…',
    statuses: {
      open: 'В работе',
      investigating: 'Разбираемся',
      closed: 'Закрыта'
    },
    details: {
      priority: 'Приоритет',
      assignee: 'Назначен',
      status: 'Статус',
      close: 'Закрыть',
      requestClose: 'Закрыть заявку'
    },
    confirmClose: {
      title: 'Закрыть заявку?',
      body: 'Подтвердите закрытие заявки {subject}. Действие необратимо.',
      cancel: 'Отмена',
      submit: 'Закрыть'
    },
    creation: {
      title: 'Создание заявки',
      subtitle: 'Опишите проблему, и мы свяжемся с вами',
      subjectLabel: 'Тема обращения',
      priorityLabel: 'Приоритет',
      messageLabel: 'Сообщение',
      submit: 'Отправить заявку',
      cancel: 'Отмена',
      successTitle: 'Заявка отправлена',
      successDescription: 'Мы уже работаем над вашим запросом.',
      successCta: 'К списку заявок'
    },
    conversation: {
      title: 'Диалог по заявке',
      timeline: 'Хронология',
      addMessageLabel: 'Ответ оператора',
      placeholder: 'Введите ответ…',
      send: 'Отправить',
      systemMessage: 'Заявка создана',
      authors: {
        agent: 'Оператор',
        customer: 'Клиент'
      }
    },
    alerts: {
      error: 'Не удалось загрузить заявки',
      resolved: 'Заявка закрыта'
    },
    actions: {
      openConversation: 'Открыть диалог',
      createTicket: 'Создать заявку'
    }
  },
  priorities: {
    high: 'Высокий',
    medium: 'Средний',
    low: 'Низкий'
  }
} as const;

