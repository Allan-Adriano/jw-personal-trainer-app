import { expect, test } from "@jest/globals";
import { videoUrl, workoutDetails } from "./workoutDetails";
import { workouts } from "./workouts";

test("todo treino tem dicas e um termo de busca de videoaula", () => {
  for (const workout of workouts) {
    const detail = workoutDetails[workout.id];
    expect(detail.tips.length).toBeGreaterThanOrEqual(3);
    expect(detail.videoSearch.trim()).not.toBe("");
  }
});

test("monta o link de busca do YouTube com o termo codificado", () => {
  expect(videoUrl(workouts[0])).toBe(
    "https://www.youtube.com/results?search_query=supino%20com%20halteres%20execu%C3%A7%C3%A3o%20correta",
  );
});