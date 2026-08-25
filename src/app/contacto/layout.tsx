export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://app.cal.com" />
      {children}
    </>
  )
}
