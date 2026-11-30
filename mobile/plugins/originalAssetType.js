const fs = require("node:fs");

// Figma exports retain the source bytes. Some resources have a .png name but
// contain JPEG data; Android's resource compiler needs the actual media type.
// Only metadata changes: the original images are never recompressed.
module.exports = function originalAssetType(asset) {
  if (asset.type !== "png" || !asset.files?.[0]) return asset;
  const file = fs.openSync(asset.files[0], "r");
  const magic = Buffer.alloc(3);
  try {
    fs.readSync(file, magic, 0, 3, 0);
  } finally {
    fs.closeSync(file);
  }
  return magic[0] === 0xff && magic[1] === 0xd8 && magic[2] === 0xff
    ? { ...asset, type: "jpg" }
    : asset;
};
