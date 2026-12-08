import Link from "next/link";

const tournaments = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: "Турнир 16/17",
  format: "6x6",
  type: "МИНИ-ФУТБОЛ",
  dates: "28.09.2026 - 30.12.2026",
  teams: "10 команд",
  status: "Прием заявок",
}));

export default function TournamentsPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f7]">
      <header className="flex justify-center pt-6 pb-4">
        <nav className="bg-white rounded-full px-10 py-4 flex gap-12 text-sm tracking-wide font-medium">
          <Link href="/">ГЛАВНАЯ</Link>
          <Link href="/tournaments">ТУРНИРЫ</Link>
          <Link href="/news">НОВОСТИ</Link>
        </nav>
      </header>
      <main className="max-w-[1200px] mx-auto px-6 py-10">
        <h1 className="font-mono text-4xl mb-10">ВСЕ ТУРНИРЫ</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tournaments.map((t) => (
            <Link key={t.id} href={`/tournaments/${t.id}`} className="bg-surface rounded-[30px] overflow-hidden hover:shadow-md transition">
              <div className="h-48 bg-gray-300" />
              <div className="p-5">
                <div className="font-mono text-2xl">{t.type} {t.format}</div>
                <div className="text-lg mt-2">{t.title}</div>
                <div className="text-sm text-muted mt-3 flex gap-3">
                  <span>{t.dates}</span>
                  <span>{t.teams}</span>
                  <span>{t.status}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
