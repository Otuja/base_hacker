export default function BadgeCard({
  tokenId,
  metadata,
}: {
  tokenId: string;
  metadata: any;
}) {
  const image =
    metadata.image?.replace?.("ipfs://", "https://ipfs.io/ipfs/") ?? "";
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <div className="h-48 flex items-center justify-center mb-3">
        {image ? (
          <img
            src={image}
            alt={metadata.name}
            className="max-h-44 object-contain"
          />
        ) : (
          <div className="text-gray-500">No image</div>
        )}
      </div>
      <div>
        <div className="font-semibold">
          {metadata.name ?? "Badge #" + tokenId}
        </div>
        <div className="text-sm text-gray-400">{metadata.description}</div>
      </div>
    </div>
  );
}
