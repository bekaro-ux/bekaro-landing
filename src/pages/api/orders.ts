import type { APIRoute } from 'astro';
import fs from 'fs';
import path from 'path';

const ordersFilePath = path.join(process.cwd(), 'public', 'data', 'orders.json');

export const GET: APIRoute = async () => {
  try {
    const data = fs.readFileSync(ordersFilePath, 'utf-8');
    return new Response(data, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to read orders data' }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { currentKg, password } = body;

    // Password semplice (da cambiare con una più sicura)
    const ADMIN_PASSWORD = 'bekaro2024';

    if (password !== ADMIN_PASSWORD) {
      return new Response(
        JSON.stringify({ error: 'Password non corretta' }),
        {
          status: 401,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
    }

    if (typeof currentKg !== 'number' || currentKg < 0 || currentKg > 250) {
      return new Response(
        JSON.stringify({ error: 'Valore kg non valido' }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
    }

    const data = {
      currentKg,
      totalKg: 250,
      lastUpdated: new Date().toISOString(),
    };

    fs.writeFileSync(ordersFilePath, JSON.stringify(data, null, 2));

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to update orders data' }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
};

