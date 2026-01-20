export default async function handler(req, res) {
  const cityName = req.query.city;

  if (!cityName) {
    return res.status(400).json({ error: "City name required" });
  }

  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=metric&appid=${process.env.WEATHER_API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
}
