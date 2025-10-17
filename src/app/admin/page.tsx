"use client";
import { useState } from "react";
import { useSigner } from "wagmi";
import { ethers } from "ethers";
import { NFT_ABI } from "../../utils/contract";
import uploadToNftStorage from "../../utils/ipfs";

export default function AdminPage() {
  const { data: signer } = useSigner();
  const [recipient, setRecipient] = useState("");
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleMint() {
    if (!signer) return alert("Connect wallet (admin)");
    if (!recipient || !name || !file)
      return alert("Fill recipient, name and image");

    try {
      setBusy(true);
      const cid = await uploadToNftStorage(file, { name, description: desc });
      const metadataURI = `ipfs://${cid}/metadata.json`;
      const contract = new ethers.Contract(
        process.env.NEXT_PUBLIC_CONTRACT_ADDRESS!,
        NFT_ABI,
        signer
      );
      const tx = await contract.mintBadge(recipient, metadataURI);
      await tx.wait();
      alert("Minted. Tx: " + tx.hash);
    } catch (err: any) {
      console.error(err);
      alert(err?.message || "Failed to mint");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Admin - Mint Badge</h2>
      <div className="space-y-3 max-w-xl">
        <input
          className="w-full p-2 rounded bg-gray-800"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="Recipient wallet address"
        />
        <input
          className="w-full p-2 rounded bg-gray-800"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Badge name"
        />
        <input
          className="w-full p-2 rounded bg-gray-800"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Description (optional)"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="w-full text-sm"
        />
        <div>
          <button
            disabled={busy}
            onClick={handleMint}
            className="px-4 py-2 bg-baseblue rounded"
          >
            {busy ? "Working..." : "Upload & Mint"}
          </button>
        </div>
        <p className="text-xs text-gray-400">
          Make sure the connected wallet is the contract owner (admin).
        </p>
      </div>
    </div>
  );
}
