import axios from "axios";
import * as cheerio from "cheerio";

export async function scrapeInstagram(instaUrl) {
  try {
    const { data } = await axios.get(instaUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    const $ = cheerio.load(data);
    const script = $('script[type="application/ld+json"]').html();
    if (!script) throw new Error("Could not extract video metadata");

    const json = JSON.parse(script);
    return {
      title: json.description || "Instagram Reel",
      thumbnail: json.thumbnailUrl || "",
      video: json.contentUrl || ""
    };
  } catch (err) {
    throw new Error("Failed to fetch video: " + err.message);
  }
}
