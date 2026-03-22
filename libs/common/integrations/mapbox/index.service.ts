import axios from 'axios';
import * as dotenv from 'dotenv';
dotenv.config();

const MAPBOX_TOKEN = process.env.MAPBOX_TOKEN;

export async function geocode(address: string) {
  const res = await axios.get(
    `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json`,
    {
      params: {
        access_token: MAPBOX_TOKEN,
        limit: 1,
      },
    },
  );

  return res.data.features[0].center; // [lng, lat]
}

export async function getDrivingDistanceMilesFromAddress(
  fromAddress: string,
  toAddress: string,
) {
  const [fromLng, fromLat] = await geocode(fromAddress);
  const [toLng, toLat] = await geocode(toAddress);

  const res = await axios.get(
    `https://api.mapbox.com/directions/v5/mapbox/driving/${fromLng},${fromLat};${toLng},${toLat}`,
    {
      params: {
        access_token: MAPBOX_TOKEN,
        geometries: 'geojson',
      },
    },
  );

  const meters = res.data.routes[0].distance;
  const miles = meters / 1609.34;

  return miles;
}

export async function getDrivingDistanceMilesFromLongLat(
  fromLng: string,
  fromLat: string,
  toLng: string,
  toLat: string,
) {
  const res = await axios.get(
    `https://api.mapbox.com/directions/v5/mapbox/driving/${fromLng},${fromLat};${toLng},${toLat}`,
    {
      params: {
        access_token: MAPBOX_TOKEN,
        geometries: 'geojson',
      },
    },
  );

  const meters = res.data.routes[0].distance;
  const miles = meters / 1609.34;

  return miles;
}
