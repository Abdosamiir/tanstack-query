import { API } from "../../lib/constants/api.constant";

const BASE_URL = API + "/posts";

export const getPosts = async () => {
  const res = await fetch(BASE_URL);
  const payload = await res.json();

  if (!res.ok) {
    throw new Error(payload.message);
  }
  return payload;
};
