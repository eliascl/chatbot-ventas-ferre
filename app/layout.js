import './globals.css'

export const metadata = {
  title: 'Chatbot Calificador Leads Ferreteria',
  description: 'Sistema de AI para ventas con scoring holístico',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body>{children}</body>
    </html>
  )
}
