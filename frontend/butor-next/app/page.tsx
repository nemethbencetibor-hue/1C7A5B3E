export default async function HomePage() {
const res = await fetch("http://localhost:3000/api/butorok");
const butorok = await res.json();
return (
<main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
<h1>Bútorok listája</h1>
<ul>
{butorok.map((b: any) => (
<li key={b.id}>
🪑 <strong>{b.nev}</strong> – {b.ar} Ft ({b.anyag})
</li>
))}
</ul>
</main>
);
}