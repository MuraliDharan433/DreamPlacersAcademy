/**
 * Rules behind the homepage course finder. Pure and framework-free, so the
 * mapping can be read and changed without touching the component.
 */
export type Interest = "build" | "logic" | "test" | "data" | "cloud" | "design";
export type Experience = "none" | "some" | "working";
export type Pace = "short" | "long";

export interface FinderAnswers {
  interest: Interest;
  experience: Experience;
  pace: Pace;
}

export interface FinderResult {
  slug: string;
  alternateSlug: string;
  reason: string;
}

export function recommendCourse({
  interest,
  experience,
  pace,
}: FinderAnswers): FinderResult {
  const beginner = experience === "none";

  switch (interest) {
    case "build":
      return pace === "long"
        ? {
            slug: "full-stack-development",
            alternateSlug: "front-end-development",
            reason:
              "You like building things and have time to go deep, so learn both the screen and the server behind it.",
          }
        : {
            slug: "front-end-development",
            alternateSlug: "full-stack-development",
            reason:
              "You like building things people can see, and this gets you there without a long course.",
          };
    case "logic":
      return pace === "long"
        ? {
            slug: "full-stack-development",
            alternateSlug: "back-end-development",
            reason:
              "You enjoy how systems work and have the time to learn a complete application end to end.",
          }
        : {
            slug: "back-end-development",
            alternateSlug: "full-stack-development",
            reason:
              "You care more about how things work than how they look. That is back-end work.",
          };
    case "test":
      return beginner
        ? {
            slug: "ui-testing",
            alternateSlug: "api-testing",
            reason:
              "The manual testing track needs no coding or testing experience, so you can start right away.",
          }
        : {
            slug: "api-testing",
            alternateSlug: "mobile-testing",
            reason:
              "You already know some code, so you can move into automation sooner.",
          };
    case "data":
      return !beginner && pace === "long"
        ? {
            slug: "ai-and-ml",
            alternateSlug: "data-analyst",
            reason:
              "You know some programming and have time for the maths, which this course builds on.",
          }
        : {
            slug: "data-analyst",
            alternateSlug: "ai-and-ml",
            reason:
              "You like finding patterns, and this course needs only basic Excel and school-level maths.",
          };
    case "cloud":
      return beginner
        ? {
            slug: "back-end-development",
            alternateSlug: "devops-engineer",
            reason:
              "DevOps expects some programming. Start here first, then move to cloud with a solid base.",
          }
        : {
            slug: "devops-engineer",
            alternateSlug: "back-end-development",
            reason:
              "You have the basics DevOps expects, and you want to run systems rather than only write code.",
          };
    case "design":
      return {
        slug: "ui-ux-design",
        alternateSlug: "front-end-development",
        reason:
          "You notice how things look and feel. This course needs no design or coding experience.",
      };
  }
}
