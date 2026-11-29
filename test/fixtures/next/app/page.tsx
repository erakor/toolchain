export default function Page() {
  const key = process.env.NEXT_PUBLIC_API_KEY
  return (
    <main>
      <img src="/a.png" alt="" />
      <a href="/about">About</a>
      <script src="https://example.com/a.js" />
      <span>{key}</span>
    </main>
  )
}
