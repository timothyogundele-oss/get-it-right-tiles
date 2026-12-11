import { imageSlotAssets, pageHeroAssets } from "../src/lib/assets.ts";
import { showrooms } from "../src/data/showrooms.ts";

for (const [page, content] of Object.entries(pageHeroAssets)) {
  const image = content.hero.image;
  if (image.isPlaceholder) {
    console.log(`${page}.hero.image\t${image.src}\t${page}`);
  }
}

for (const [slot, image] of Object.entries(imageSlotAssets)) {
  if (image.isPlaceholder) {
    const page = slot.split(".")[0];
    console.log(`${slot}\t${image.src ?? "(no image file)"}\t${page}`);
  }
}

for (const showroom of showrooms) {
  for (const image of showroom.images) {
    if (image.isPlaceholder) {
      console.log(`${image.key}\t${image.src}\tshowrooms`);
    }
  }
}
