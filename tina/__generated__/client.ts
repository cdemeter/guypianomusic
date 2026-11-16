import { createClient } from "tinacms/dist/client";
import { queries } from "./types.js";
export const client = createClient({ cacheDir: '/Volumes/Magyariyya/working/gpm/dotcom/tina/__generated__/.cache/1788751715106', url: 'http://localhost:4001/graphql', token: 'null', queries,  });
export default client;
  