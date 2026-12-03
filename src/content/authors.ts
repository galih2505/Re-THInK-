/** Blog authors, by the name a post gives in its `author` front matter. */
import type {Portrait} from '../lib/types';

export const AUTHORS: Record<string, {role: string; portrait: Portrait}> = {
  "Re-THInK Editorial Team": {
    role: "Regenerative tourism advisers",
    portrait: {
      bg: "#cfc8bc",
      skin: "#c99a7a",
      hair: "#2b1d15",
      top: "#224032",
      long: true
    }
  },
  "Re-THInK Data Team": {
    role: "Intelligent technology advisers",
    portrait: {
      bg: "#c9cfc8",
      skin: "#b98566",
      hair: "#1f1712",
      top: "#3f5244"
    }
  }
};
