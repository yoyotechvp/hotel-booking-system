'use client';

export default function LoginForm() {
  return (
    <form action="/api/auth/callback/credentials" method="post" className="space-y-4">
      <h2 className="text-2xl font-bold">Login</h2>
      <div>
        <label htmlFor="email" className="block text-sm font-medium">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full px-4 py-2 border rounded-md"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          required
          className="w-full px-4 py-2 border rounded-md"
        />
      </div>
      <input type="hidden" name="callbackUrl" value="/" />
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
        Login
      </button>
    </form>
  );
}