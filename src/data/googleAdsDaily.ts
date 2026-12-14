/**
 * Exact daily Google Ads figures for Paddington Park (account 252-483-0937),
 * pulled from the Google Ads API through Windsor.ai (3–29 Nov on 30 Nov 2026,
 * 30 Nov–6 Dec on 7 Dec, 7–9 Dec on 10 Dec, 10–13 Dec on 14 Dec 2026).
 * Each entry: [campaign key, cost AED, clicks, impressions].
 * Replaces the screenshot-derived 3–8 Nov, 9–15 Nov and 16–25 Nov windows.
 */
export type DailyEntry = [string, number, number, number];

export const GOOGLE_ADS_DAILY: Record<string, DailyEntry[]> = {
  "2026-11-03": [["eyfs", 27.08, 10, 122], ["premium", 0, 0, 33], ["genericDubai", 189.93, 3, 47], ["brand", 6.06, 8, 20], ["nearMe", 23.6, 8, 217], ["ageSpecific", 37.44, 1, 1], ["locationCore", 28.26, 6, 70], ["summerCampAges", 0, 0, 3], ["summerCampIndoor", 2.91, 1, 23]],
  "2026-11-04": [["eyfs", 20.71, 9, 164], ["premium", 4.18, 1, 35], ["genericDubai", 13.58, 2, 187], ["brand", 4.75, 5, 26], ["nearMe", 26.32, 10, 228], ["ageSpecific", 23.2372, 2, 59], ["locationCore", 43.97, 12, 87], ["summerCampAges", 0, 0, 1], ["summerCampIndoor", 2.96, 1, 18]],
  "2026-11-05": [["eyfs", 17.0374, 8, 92], ["premium", 10.57, 2, 49], ["genericDubai", 10.6, 3, 21], ["brand", 5.47, 6, 37], ["nearMe", 21.13, 9, 199], ["ageSpecific", 25.86, 1, 39], ["locationCore", 28.79, 8, 54], ["summerCampAges", 0, 0, 1], ["summerCampIndoor", 0, 0, 21]],
  "2026-11-06": [["eyfs", 13.1, 6, 60], ["premium", 5.81, 1, 31], ["genericDubai", 12.84, 1, 45], ["brand", 6.41, 7, 25], ["nearMe", 24.13, 11, 244], ["ageSpecific", 23.76, 5, 138], ["locationCore", 23.6937, 8, 76], ["summerCampAges", 0, 0, 2], ["summerCampIndoor", 0, 0, 10]],
  "2026-11-07": [["eyfs", 5.96, 3, 77], ["premium", 0, 0, 23], ["genericDubai", 10.19, 1, 46], ["brand", 0.04, 2, 3], ["nearMe", 15.74, 6, 178], ["ageSpecific", 19.725, 4, 107], ["locationCore", 20.72, 5, 42], ["summerCampIndoor", 2.9, 1, 20]],
  "2026-11-08": [["eyfs", 6.07, 3, 67], ["premium", 5.9, 1, 25], ["genericDubai", 12.35, 2, 15], ["brand", 0.91, 1, 3], ["nearMe", 9.93, 4, 175], ["ageSpecific", 23.2493, 5, 84], ["locationCore", 4.71, 1, 45], ["summerCampAges", 0, 0, 1], ["summerCampIndoor", 0, 0, 7]],
  "2026-11-09": [["eyfs", 29.91, 11, 207], ["premium", 28.21, 5, 48], ["genericDubai", 10.5564, 3, 135], ["brand", 5.36, 6, 29], ["nearMe", 34.67, 15, 384], ["ageSpecific", 24.53, 1, 1], ["locationCore", 23.06, 5, 72], ["summerCampIndoor", 0, 0, 3]],
  "2026-11-10": [["eyfs", 25.21, 10, 144], ["premium", 0, 0, 34], ["genericDubai", 12.7711, 4, 50], ["brand", 10.65, 12, 27], ["nearMe", 22.35, 12, 296], ["ageSpecific", 23.22, 2, 14], ["locationCore", 41.92, 10, 97], ["summerCampIndoor", 2.99, 1, 4]],
  "2026-11-11": [["eyfs", 19.04, 9, 108], ["premium", 5.97, 1, 30], ["genericDubai", 11.51, 4, 21], ["brand", 5.04, 7, 23], ["nearMe", 22.57, 11, 280], ["ageSpecific", 23.5, 3, 25], ["locationCore", 27.89, 6, 78], ["summerCampAges", 0, 0, 2], ["summerCampIndoor", 0, 0, 2]],
  "2026-11-12": [["eyfs", 17.35, 8, 206], ["premium", 11.67, 2, 51], ["genericDubai", 24.82, 2, 17], ["brand", 3.99, 6, 34], ["nearMe", 21.11, 13, 240], ["ageSpecific", 24.3674, 3, 172], ["locationCore", 20.67, 5, 73], ["summerCampAges", 0, 0, 1], ["summerCampIndoor", 0, 0, 11]],
  "2026-11-13": [["eyfs", 8.56, 4, 143], ["premium", 17.51, 3, 46], ["genericDubai", 12.68, 1, 9], ["brand", 3.69, 5, 15], ["nearMe", 13.57, 7, 216], ["ageSpecific", 25.35, 1, 1], ["locationCore", 31.23, 7, 58], ["summerCampIndoor", 0, 0, 3]],
  "2026-11-14": [["eyfs", 6.39, 3, 58], ["premium", 5.53, 1, 12], ["genericDubai", 12.79, 2, 32], ["brand", 1.98, 2, 4], ["nearMe", 12.52, 6, 170], ["ageSpecific", 22.72, 3, 48], ["locationCore", 18.14, 4, 25], ["summerCampAges", 0, 0, 1], ["summerCampIndoor", 5.93, 2, 15]],
  "2026-11-15": [["eyfs", 9.52, 4, 55], ["premium", 4.3, 1, 38], ["genericDubai", 10.53, 2, 81], ["brand", 2.5, 3, 13], ["nearMe", 28.59, 13, 205], ["ageSpecific", 25.05, 2, 35], ["locationCore", 9.69, 2, 50], ["summerCampAges", 0, 0, 3], ["summerCampIndoor", 0, 0, 3]],
  "2026-11-16": [["eyfs", 30.98, 11, 195], ["premium", 5.98, 1, 50], ["genericDubai", 11.35, 1, 49], ["brand", 2.19, 3, 17], ["nearMe", 33.76, 13, 313], ["ageSpecific", 25.43, 1, 2], ["locationCore", 27.24, 6, 122], ["summerCampAges", 0, 0, 2], ["summerCampIndoor", 0, 0, 5]],
  "2026-11-17": [["eyfs", 18.15, 7, 118], ["premium", 0, 0, 48], ["genericDubai", 9.89, 1, 3], ["brand", 6.48, 9, 29], ["nearMe", 26, 12, 370], ["ageSpecific", 25.76, 3, 142], ["locationCore", 40.9, 9, 108], ["summerCampAges", 0, 0, 1], ["summerCampIndoor", 0, 0, 4]],
  "2026-11-18": [["eyfs", 7.24, 3, 120], ["premium", 19.51, 4, 61], ["genericDubai", 7.59, 2, 75], ["brand", 3.9, 4, 19], ["nearMe", 24.49, 11, 245], ["ageSpecific", 25.82, 2, 101], ["locationCore", 22.01, 6, 60], ["summerCampIndoor", 0, 0, 9]],
  "2026-11-19": [["eyfs", 13.87, 5, 169], ["premium", 0, 0, 67], ["genericDubai", 18.3198, 6, 164], ["brand", 4.44, 5, 19], ["nearMe", 16.75, 7, 273], ["ageSpecific", 13, 1, 63], ["locationCore", 44.71, 10, 83], ["summerCampIndoor", 0, 0, 2]],
  "2026-11-20": [["eyfs", 22.21, 8, 150], ["premium", 17.44, 3, 27], ["genericDubai", 5.74, 1, 25], ["brand", 2.07, 3, 17], ["nearMe", 17.8, 9, 225], ["ageSpecific", 26.83, 2, 28], ["locationCore", 26.78, 7, 94], ["summerCampIndoor", 0, 0, 1]],
  "2026-11-21": [["eyfs", 14.94, 7, 74], ["premium", 5.71, 1, 35], ["genericDubai", 8.0035, 3, 95], ["brand", 0.48, 1, 6], ["nearMe", 8.44, 4, 184], ["ageSpecific", 18.3303, 4, 94], ["locationCore", 27.83, 7, 64], ["summerCampAges", 0, 0, 3], ["summerCampIndoor", 0, 0, 1]],
  "2026-11-22": [["eyfs", 6.28, 3, 104], ["premium", 10.56, 2, 31], ["genericDubai", 9.63, 1, 13], ["brand", 0.97, 1, 13], ["nearMe", 16.58, 7, 150], ["ageSpecific", 23.69, 2, 41], ["locationCore", 0, 0, 27], ["summerCampAges", 0, 0, 2]],
  "2026-11-23": [["eyfs", 14.77, 7, 139], ["premium", 13.25, 3, 36], ["genericDubai", 11.5477, 3, 48], ["brand", 5.36, 7, 37], ["nearMe", 19.86, 11, 159], ["ageSpecific", 19.6, 1, 5], ["locationCore", 29.25, 7, 103], ["summerCampIndoor", 0, 0, 8]],
  "2026-11-24": [["eyfs", 19.38, 9, 134], ["premium", 11.64, 2, 47], ["genericDubai", 10.65, 4, 65], ["brand", 2, 2, 16], ["nearMe", 19.04, 10, 241], ["ageSpecific", 20.4, 4, 56], ["locationCore", 41.78, 9, 92], ["summerCampIndoor", 1.95, 1, 3]],
  "2026-11-25": [["eyfs", 10.29, 5, 98], ["premium", 17.34, 3, 72], ["genericDubai", 8.3, 1, 7], ["brand", 7.25, 8, 31], ["nearMe", 16.7, 8, 158], ["ageSpecific", 19.86, 2, 26], ["locationCore", 17.41, 4, 73], ["summerCampAges", 0, 0, 2], ["summerCampIndoor", 0, 0, 1], ["winterCamp", 7.73, 2, 32]],
  "2026-11-26": [["eyfs", 2.39, 1, 51], ["premium", 0, 0, 21], ["brand", 6.75, 7, 65], ["nearMe", 15.59, 7, 215], ["locationCore", 18.05, 5, 47], ["winterCamp", 55.33, 13, 219]],
  "2026-11-27": [["eyfs", 8.3, 3, 73], ["premium", 0, 0, 14], ["brand", 6.52, 7, 26], ["nearMe", 10.43, 4, 182], ["locationCore", 4.82, 1, 28], ["winterCamp", 30.98, 7, 200]],
  "2026-11-28": [["eyfs", 0, 0, 55], ["premium", 11.94, 2, 11], ["brand", 3.28, 5, 10], ["nearMe", 17.64, 6, 234], ["locationCore", 4.93, 1, 15], ["winterCamp", 28.05, 7, 136]],
  "2026-11-29": [["eyfs", 17.32, 6, 41], ["premium", 6, 1, 7], ["brand", 1.92, 2, 11], ["nearMe", 5.9, 2, 184], ["locationCore", 2.72, 1, 24], ["winterCamp", 30.87, 9, 165]],
  "2026-11-30": [["eyfs", 19.99, 7, 81], ["premium", 17.91, 3, 26], ["brand", 5.55, 7, 43], ["nearMe", 22.44, 10, 151], ["locationCore", 0, 0, 54], ["winterCamp", 27.02, 9, 200]],
  "2026-12-01": [["eyfs", 8.44, 3, 81], ["premium", 11.84, 2, 18], ["brand", 4.3, 5, 18], ["nearMe", 11.69, 6, 150], ["locationCore", 9.84, 2, 47], ["winterCamp", 31.61, 9, 182]],
  "2026-12-02": [["eyfs", 0, 0, 24], ["premium", 13.91, 3, 16], ["brand", 1.54, 2, 8], ["nearMe", 1.99, 1, 60], ["locationCore", 5.94, 1, 15], ["winterCamp", 28.53, 9, 178]],
  "2026-12-03": [["eyfs", 0, 0, 22], ["premium", 5.95, 1, 13], ["brand", 0, 0, 8], ["nearMe", 0, 0, 37], ["locationCore", 6.88, 1, 16], ["winterCamp", 34.66, 9, 204]],
  "2026-12-04": [["eyfs", 5.91, 2, 20], ["premium", 5.71, 1, 17], ["brand", 4.74, 11, 33], ["nearMe", 8.03, 3, 60], ["locationCore", 6.71, 2, 23], ["winterCamp", 36.2, 8, 221]],
  "2026-12-05": [["eyfs", 0, 0, 17], ["premium", 0, 0, 10], ["brand", 3.76, 4, 15], ["nearMe", 11.8, 4, 75], ["locationCore", 5.8, 1, 19], ["winterCamp", 30.54, 7, 161]],
  "2026-12-06": [["eyfs", 2.97, 1, 29], ["premium", 0, 0, 13], ["brand", 0.65, 1, 12], ["nearMe", 5.95, 2, 83], ["locationCore", 0, 0, 20], ["winterCamp", 31.51, 8, 229]],
  "2026-12-07": [["eyfs", 2.9, 1, 46], ["premium", 0, 0, 6], ["brand", 4.07, 6, 25], ["nearMe", 2.86, 1, 161], ["locationCore", 18.79, 3, 44], ["winterCamp", 21.13, 7, 170]],
  "2026-12-08": [["eyfs", 6, 2, 31], ["premium", 0, 0, 11], ["brand", 6.66, 9, 35], ["nearMe", 19.65, 7, 162], ["locationCore", 23.62, 4, 47], ["winterCamp", 21.42, 7, 159]],
  "2026-12-09": [["eyfs", 3, 1, 30], ["premium", 5.87, 1, 26], ["brand", 3.72, 5, 20], ["nearMe", 18.32, 7, 142], ["locationCore", 5, 1, 31], ["winterCamp", 20.73, 8, 159]],
  "2026-12-10": [["eyfs", 0, 0, 17], ["premium", 0, 0, 8], ["brand", 8.65, 10, 38], ["nearMe", 5.9, 2, 86], ["locationCore", 39.82, 7, 60], ["winterCamp", 23.4, 8, 261]],
  "2026-12-11": [["eyfs", 14.77, 5, 27], ["premium", 0, 0, 15], ["brand", 4.44, 8, 27], ["nearMe", 11.07, 5, 65], ["locationCore", 19.93, 3, 42], ["winterCamp", 19.46, 8, 200]],
  "2026-12-12": [["eyfs", 2.81, 1, 26], ["premium", 0, 0, 25], ["brand", 9.69, 10, 39], ["nearMe", 8.1, 3, 94], ["locationCore", 0, 0, 17], ["winterCamp", 23.63, 11, 296]],
  "2026-12-13": [["eyfs", 0, 0, 11], ["premium", 0, 0, 6], ["brand", 2.9, 3, 13], ["nearMe", 0, 0, 55], ["locationCore", 27.89, 6, 33], ["winterCamp", 22.63, 10, 345]],
};

/** Campaigns paused on 25 Nov 2026 (their last day with traffic). */
export const PAUSED_ON_2026_11_25 = ["genericDubai", "ageSpecific", "summerCampAges", "summerCampIndoor"];
