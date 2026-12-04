import { describe, expect, test } from "vitest";
import { ZGetWebhooksFilter } from "./webhooks";

const surveyId1 = "cm00000000000000000000001";
const surveyId2 = "cm00000000000000000000002";

describe("ZGetWebhooksFilter", () => {
  test("accepts a single surveyIds string from query params", () => {
    const result = ZGetWebhooksFilter.safeParse({ surveyIds: surveyId1 });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.surveyIds).toEqual([surveyId1]);
    }
  });

  test("accepts comma-separated surveyIds string from query params", () => {
    const result = ZGetWebhooksFilter.safeParse({ surveyIds: `${surveyId1},${surveyId2}` });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.surveyIds).toEqual([surveyId1, surveyId2]);
    }
  });

  test("accepts an array of surveyIds", () => {
    const result = ZGetWebhooksFilter.safeParse({ surveyIds: [surveyId1, surveyId2] });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.surveyIds).toEqual([surveyId1, surveyId2]);
    }
  });

  test("rejects invalid cuid2 values in surveyIds", () => {
    const result = ZGetWebhooksFilter.safeParse({ surveyIds: "not-a-valid-cuid!" });
    expect(result.success).toBe(false);
  });
});
