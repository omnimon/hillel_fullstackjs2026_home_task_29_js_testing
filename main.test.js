const { ageClassification, weekFn } = require("./main");

describe("ageClassification", () => {
  test.each([
    [-1, null],
    [0, null],
    [1, "Дитинство"],
    [24, "Дитинство"],
    [24.01, "Молодість"],
    [44, "Молодість"],
    [44.01, "Зрілість"],
    [65, "Зрілість"],
    [65.1, "Старість"],
    [75, "Старість"],
    [75.01, "Довголіття"],
    [90, "Довголіття"],
    [90.01, "Рекорд"],
    [122, "Рекорд"],
    [122.01, null],
    [150, null],
  ])("returns %p for age %p", (age, expectedResult) => {
    expect(ageClassification(age)).toBe(expectedResult);
  });
});

describe("weekFn", () => {
  test.each([
    [1, "Понеділок"],
    [2, "Вівторок"],
    [3, "Середа"],
    [4, "Четвер"],
    [5, "П'ятниця"],
    [6, "Субота"],
    [7, "Неділя"],
  ])("returns %p for day number %p", (dayNumber, expectedDay) => {
    expect(weekFn(dayNumber)).toBe(expectedDay);
  });

  test.each([[9], [1.5], ["2"]])(
    "returns null for invalid value %p",
    (invalidValue) => {
      expect(weekFn(invalidValue)).toBeNull();
    },
  );
});
