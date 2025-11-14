// Service Worker para notificações do Luna Cycle

self.addEventListener('install', (event) => {
  console.log('Service Worker instalado')
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  console.log('Service Worker ativado')
  event.waitUntil(clients.claim())
})

// Lidar com notificações push
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {}
  
  const title = data.title || 'Luna Cycle - Frase do Dia 💜'
  const options = {
    body: data.body || 'Sua frase motivacional está te esperando!',
    icon: '/icon.svg',
    badge: '/icon.svg',
    tag: 'daily-motivation',
    requireInteraction: false,
    data: {
      url: data.url || '/'
    }
  }

  event.waitUntil(
    self.registration.showNotification(title, options)
  )
})

// Lidar com cliques nas notificações
self.addEventListener('notificationclick', (event) => {
  event.notification.close()

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // Se já existe uma janela aberta, focar nela
      for (const client of clientList) {
        if (client.url === event.notification.data.url && 'focus' in client) {
          return client.focus()
        }
      }
      // Caso contrário, abrir nova janela
      if (clients.openWindow) {
        return clients.openWindow(event.notification.data.url)
      }
    })
  )
})

// Lidar com mensagens do cliente
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SCHEDULE_NOTIFICATION') {
    const { time, quote } = event.data
    
    // Calcular delay até o horário agendado
    const now = new Date()
    const [hours, minutes] = time.split(':').map(Number)
    const scheduledTime = new Date()
    scheduledTime.setHours(hours, minutes, 0, 0)
    
    // Se o horário já passou hoje, agendar para amanhã
    if (scheduledTime <= now) {
      scheduledTime.setDate(scheduledTime.getDate() + 1)
    }
    
    const delay = scheduledTime.getTime() - now.getTime()
    
    // Agendar notificação
    setTimeout(() => {
      self.registration.showNotification('Luna Cycle - Frase do Dia 💜', {
        body: quote.text,
        icon: '/icon.svg',
        badge: '/icon.svg',
        tag: 'daily-motivation',
        requireInteraction: false,
        data: {
          url: '/'
        }
      })
    }, delay)
  }
})
