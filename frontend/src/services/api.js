import axios from "axios";

const BASE_URL = "http://localhost:8081/api/tour";

export const planTour = (city, budget, members) => {
  return axios.get(`${BASE_URL}/plan`, {
    params: { city, budget, members },
  });
};