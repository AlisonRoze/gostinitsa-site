import Link from "next/link";

const matches = [
  { date: "18 ОКТ 20:30 СР", location: "Краснофлотцев, 48", league: "Лига 1", round: "1 ТУР", score: "VS" },
  { date: "17 ОКТ 20:30 СР", location: "Краснофлотцев, 48", league: "Лига 1", round: "1 ТУР", score: "VS" },
  { date: "14 ОКТ 20:30 СР", location: "Краснофлотцев, 48", league: "Лига 1", round: "1 ТУР", score: "4-3" },
  { date: "13 ОКТ 20:30 СР", location: "Краснофлотцев, 48", league: "Лига 1", round: "1 ТУР", score: "4-3" },
  { date: "13 ОКТ 20:30 СР", location: "Краснофлотцев, 48", league: "Лига 1", round: "1 ТУР", score: "4-3" },
];

const leagues = [
  { title: "МИНИ-ФУТБОЛ", format: "6x6" },
  { title: "МИНИ-ФУТБОЛ", format: "7x7" },
  { title: "МИНИ-ФУТБОЛ", format: "11x11" },
  { title: "ФУТБОЛ", format: "5x5" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f7f7]">
      {/* Nav */}
      <header className="flex justify-center pt-6 pb-4">
        <nav className="bg-white rounded-full px-10 py-4 flex gap-12 text-sm tracking-wide font-medium text-muted">
          <Link href="/tournaments">ТУРНИРЫ</Link>
          <Link href="/news">НОВОСТИ</Link>
          <Link href="/participate">УЧАСТВОВАТЬ</Link>
        </nav>
      </header>

      <main className="max-w-[1200px] mx-auto px-6 space-y-10 pb-16">
        {/* Matches */}
        <section className="bg-surface rounded-[30px] p-8">
          <h2 className="font-mono text-3xl font-medium mb-6">Матчи</h2>
          <div className="flex gap-5 overflow-x-auto pb-2">
            {matches.map((m, i) => (
              <div key={i} className="bg-white rounded-[15px] w-[210px] h-[192px] shrink-0 p-4 flex flex-col items-center text-center text-sm">
                <div className="text-xs mb-2">{m.date}</div>
                <div className="flex items-center gap-2 my-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200" />
                  <span className="font-mono text-2xl">{m.score}</span>
                  <div className="w-10 h-10 rounded-full bg-gray-200" />
                </div>
                <div className="text-xs text-muted">{m.league}<br />{m.round}</div>
                <div className="text-[11px] mt-1 text-muted/80">{m.location}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Leagues */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {leagues.map((l, i) => (
            <div key={i} className="bg-surface rounded-[30px] h-[122px] flex flex-col items-center justify-center text-center">
              <div className="font-mono text-2xl font-medium">{l.title}</div>
              <div className="font-mono text-2xl mt-1">{l.format}</div>
            </div>
          ))}
        </section>

        {/* News */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="relative rounded-[30px] overflow-hidden h-[442px] bg-gray-300">
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <div className="text-sm font-bold">30.09.2026</div>
              <div className="font-mono text-2xl mt-1">Сезон 2026/2027 стартовал</div>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            {[1, 2].map((i) => (
              <div key={i} className="relative rounded-[30px] overflow-hidden h-[209px] bg-gray-300">
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-6 text-white">
                  <div className="text-xs font-bold">30.09.2026</div>
                  <div className="text-lg font-bold mt-1">Правила прохождения на стадион</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Albums */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-surface rounded-[30px] overflow-hidden h-[270px]">
              <div className="h-[158px] bg-gray-300" />
              <div className="p-6">
                <div className="text-lg">Награждение Лига 1</div>
                <div className="text-sm text-muted mt-2">14.01.25</div>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white mt-10 py-16 relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 flex justify-end">
          <Link href="/login" className="bg-brand text-white font-mono text-lg px-10 py-3 rounded-[20px]">
            ВОЙТИ
          </Link>
        </div>
      </footer>
    </div>
  );
}
