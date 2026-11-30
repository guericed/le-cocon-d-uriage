// Road elevation profiles from the studio, used by the altitude chart.
// Each point is [minutes by car from the studio, altitude in metres].
// Route: OSRM driving (router.project-osrm.org), sampled every ~0.9 min; elevation: Open-Meteo
// (Copernicus DEM 90 m). Measured 30/11/2026; durations rescaled to the verified 21 and 20 min.
export const toGrenoble: [number, number][] = [[0, 419], [1.0, 442], [1.9, 458], [2.9, 496], [3.8, 475], [4.8, 458], [5.7, 441], [6.7, 387], [7.6, 356], [8.6, 352], [9.5, 320], [10.5, 253], [11.5, 236], [12.4, 223], [13.4, 220], [14.3, 219], [15.3, 220], [16.2, 219], [17.2, 218], [18.1, 221], [19.1, 220], [20.0, 220], [21, 215]];

export const toChamrousse: [number, number][] = [[0, 419], [0.9, 438], [1.8, 503], [2.7, 539], [3.6, 583], [4.5, 631], [5.5, 739], [6.4, 787], [7.3, 860], [8.2, 922], [9.1, 1037], [10.0, 1102], [10.9, 1166], [11.8, 1236], [12.7, 1311], [13.6, 1384], [14.5, 1432], [15.4, 1481], [16.4, 1581], [17.3, 1648], [18.2, 1698], [19.1, 1721], [20, 1753]];
