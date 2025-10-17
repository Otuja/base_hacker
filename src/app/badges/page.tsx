"use client";
import { useAccount } from "wagmi";
import { useState } from "react";
import { ethers } from "ethers";
import { NFT_ABI } from "../../utils/contract";
import BadgeCard from "../../components/BadgeCard";

export default function BadgesPage() {
  const { address } = useAccount();
  const [badges, setBadges] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadBadges() {
    if (!address) return alert("Connect wallet first");
    try {
      setLoading(true);
      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const contract = new ethers.Contract(
        process.env.NEXT_PUBLIC_CONTRACT_ADDRESS!,
        NFT_ABI,
        provider
      );
      const balance = Number(await contract.balanceOf(address));
      const items: any[] = [];
      for (let i = 0; i < balance; i++) {
        const tokenId = await contract.tokenOfOwnerByIndex(address, i);
        const uri: string = await contract.tokenURI(tokenId);
        const normalized = uri.replace("ipfs://", "https://ipfs.io/ipfs/");
        const res = await fetch(normalized);
        const meta = await res.json();
        items.push({ tokenId: tokenId.toString(), metadata: meta });
      }
      setBadges(items);
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Failed to load badges");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <button onClick={loadBadges} className="px-4 py-2 bg-baseblue rounded">
          Load My Badges
        </button>
        <div className="text-sm text-gray-400">
          {address ?? "Not connected"}
        </div>
      </div>

      {loading && <div>Loading...</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {badges.length === 0 && !loading && (
          <div className="text-gray-400">No badges found.</div>
        )}
        {badges.map((b) => (
          <BadgeCard
            key={b.tokenId}
            tokenId={b.tokenId}
            metadata={b.metadata}
          />
        ))}
      </div>
    </div>
  );
}
