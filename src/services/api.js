import axios from "axios";

const ACCESS_KEY = "O73AhITMe4yqiTLCkwehwnfcpErgQKPJ-6LhO_WwFoA";
const API_URL = "https://api.unsplash.com/search/photos";

async function fetchImages(query, page, per_page) {
  const resp = await axios.get(API_URL, {
    params: { query, page, per_page },
    headers: { Authorization: `Client-ID ${ACCESS_KEY}` },
  });

  return resp;
}

export default fetchImages;
