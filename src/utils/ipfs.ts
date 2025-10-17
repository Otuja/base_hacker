import { NFTStorage, File } from "nft.storage";

export default async function uploadToNftStorage(
  file: globalThis.File,
  metadata: { name: string; description?: string }
) {
  const key = process.env.NEXT_PUBLIC_NFT_STORAGE_KEY;
  if (!key) throw new Error("Missing NFT_STORAGE_KEY in .env.local");

  const client = new NFTStorage({ token: key });
  const arrayBuffer = await file.arrayBuffer();
  const nftFile = new File([arrayBuffer], file.name, { type: file.type });

  const result = await client.store({
    name: metadata.name,
    description: metadata.description ?? "",
    image: nftFile,
  });

  // result.ipnft is the CID for metadata (ipnft://<CID>/metadata.json)
  return result.ipnft;
}
