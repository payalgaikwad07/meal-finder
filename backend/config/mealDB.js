import axios from "axios"

const API_URL= "https://www.themealdb.com/api/json/v1/1";

// craete axios instand

const mealDB = axios.create({
    baseURL: API_URL,
    timeout: 8000,
});

// cache for meal details (shared across users)
const lookupCache = new Map();
const cache_TTL_MS = 10 * 60 * 1000;

async function getMealDetailsCached(mealId) {
    if(!mealId) return null;

    const cached = lookupCache.get(mealId);

    // Return cached data if it is less than 10 minutes old
    if(cached && Date.now() - cached.timestamp <  cahe_TTL_MS) {
        return cached.data;
    }

    try {
        // fetch meal details from mealDB
        const res = await mealDB.get(`/lookup.php?i=${mealId}`);
        const meal = res.data?.meals?.[0] || null;

        if(meal) {
            lookupCache.set(mealId, {
                data:meal,
                timestamp: Date.now(),
            });
        }

        return meal;
    } catch (error) {
        return null
    };
}

