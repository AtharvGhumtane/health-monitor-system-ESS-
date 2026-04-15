const BASE_URL = "http://localhost:8080/api";

export const getSensorData = async () => {
  const res = await fetch(`${BASE_URL}/sensors`);
  if (!res.ok) throw new Error(`Sensor API error: ${res.status}`);
  return res.json();
};

export const postBMI = async ({ height, weight }) => {
  const res = await fetch(`${BASE_URL}/bmi`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ height, weight }),
  });
  if (!res.ok) throw new Error(`BMI API error: ${res.status}`);
  return res.json();
};