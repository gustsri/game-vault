
// const API_KEY = process.env.NEXT_PUBLIC_RAWG_API_KEY;
// const BASE_URL = "https://api.rawg.io/api";

// export async function fetchGamesgenre(genre, page = 1, pageSize = 20) {
//   try {
//     // ดึงข้อมูลเกมตาม Genre ที่ระบุ
//     const res = await fetch(`${BASE_URL}/games?key=${API_KEY}&genres=${genre}&page=${page}&page_size=${pageSize}`);
    
//     if (!res.ok) throw new Error("Failed to fetch games genre");
    
//     const data = await res.json();
//     const games = data.results;

//     // ดึง screenshots และ description ของแต่ละเกม
//     const gamesWithDetails = await Promise.all(
//       games.map(async (game) => {
//         try {
//           // ดึง screenshots
//           const screenshotsRes = await fetch(`${BASE_URL}/games/${game.id}/screenshots?key=${API_KEY}`);
//           const screenshotsData = screenshotsRes.ok ? await screenshotsRes.json() : { results: [] };

//           // ดึงรายละเอียดเกมเพื่อเอา description
//           const detailsRes = await fetch(`${BASE_URL}/games/${game.id}?key=${API_KEY}`);
//           const detailsData = detailsRes.ok ? await detailsRes.json() : { description: "No description available." };

//           return {
//             ...game,
//             screenshots: screenshotsData.results,
//             description: detailsData.description_raw || "No description available.", // ใช้ description_raw เพื่อให้ไม่มี HTML
//           };
//         } catch (error) {
//           console.error(`Error fetching details for game ${game.id}:`, error);
//           return { ...game, screenshots: [], description: "No description available." };
//         }
//       })
//     );

//     return {
//       results: gamesWithDetails,
//       hasMore: games.length === pageSize,
//     };
//   } catch (error) {
//     console.error("Error fetching games genre:", error);
//     return { results: [], hasMore: false };
//   }
// }
