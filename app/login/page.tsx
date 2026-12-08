export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f7] flex items-center justify-center">
      <div className="bg-white rounded-[30px] p-12 w-full max-w-md shadow-sm">
        <h1 className="font-mono text-3xl text-center mb-8">Войдите в аккаунт</h1>
        <form className="space-y-6">
          <input type="email" placeholder="Email" className="w-full border rounded-2xl px-4 py-3" />
          <input type="password" placeholder="Пароль" className="w-full border rounded-2xl px-4 py-3" />
          <button type="submit" className="w-full bg-brand text-white font-mono py-3 rounded-[20px]">ВОЙТИ</button>
        </form>
      </div>
    </div>
  );
}
