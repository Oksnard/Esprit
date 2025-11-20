export const en = {
  app: {
    title: 'Esprit Support',
    nav: {
      tickets: 'Tickets',
      create: 'Create ticket'
    },
    operator: {
      label: 'Operator',
      roles: {
        admin: 'Administrator',
        agent: 'Agent'
      }
    },
    header: {
      subtitle: 'Support center',
      greeting: 'Hello, {name}',
      fallback: 'Welcome to the support center'
    },
    actions: {
      refresh: 'Refresh data',
      refreshing: 'Refreshing',
      logout: 'Sign out'
    },
    alerts: {
      sessionError: 'Failed to load data. Please refresh the page or try again later.'
    }
  },
  tickets: {
    queueLabel: 'Queue',
    queueTitle: 'Active tickets',
    empty: 'Nothing in the queue. Refresh to check for new requests.',
    loading: 'Loading data…',
    statuses: {
      open: 'In progress',
      investigating: 'Investigating',
      closed: 'Closed'
    },
    details: {
      priority: 'Priority',
      assignee: 'Assignee',
      status: 'Status',
      close: 'Close',
      requestClose: 'Resolve ticket'
    },
    confirmClose: {
      title: 'Close the ticket?',
      body: 'Confirm closing ticket {subject}. This action cannot be undone.',
      cancel: 'Cancel',
      submit: 'Close'
    },
    creation: {
      title: 'Create a ticket',
      subtitle: 'Describe the issue and we will reach out shortly',
      subjectLabel: 'Subject',
      priorityLabel: 'Priority',
      messageLabel: 'Message',
      submit: 'Submit ticket',
      cancel: 'Cancel',
      successTitle: 'Ticket submitted',
      successDescription: 'We are already working on your request.',
      successCta: 'Back to tickets'
    },
    conversation: {
      title: 'Ticket conversation',
      timeline: 'Timeline',
      addMessageLabel: 'Agent response',
      placeholder: 'Type a response…',
      send: 'Send',
      systemMessage: 'Ticket created',
      authors: {
        agent: 'Agent',
        customer: 'Customer'
      }
    },
    alerts: {
      error: 'Failed to load tickets',
      resolved: 'Ticket closed'
    },
    actions: {
      openConversation: 'Open conversation',
      createTicket: 'Create ticket'
    }
  },
  priorities: {
    high: 'High',
    medium: 'Medium',
    low: 'Low'
  }
} as const;

