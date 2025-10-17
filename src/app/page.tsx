export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="p-6 bg-gray-800 rounded-lg">
        <h2 className="text-xl font-semibold text-baseblue">BaseBadge</h2>
        <p className="mt-2 text-gray-300">
          Mint NFT badges to wallets for verified contributions on Base Sepolia.
        </p>
        <div className="mt-4 flex gap-3">
          <a className="px-4 py-2 bg-baseblue rounded" href="/admin">
            Admin
          </a>
          <a className="px-4 py-2 border rounded" href="/badges">
            My Badges
          </a>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold">Demo badges</h3>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-800 rounded">Base OG</div>
          <div className="p-4 bg-gray-800 rounded">Onchain Builder</div>
          <div className="p-4 bg-gray-800 rounded">Community Contributor</div>
        </div>
      </section>
    </div>
  );
}
