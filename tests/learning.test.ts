import test from "node:test";
import assert from "node:assert/strict";
import {
  subjects,
  all,
  bySlug,
  chapters,
  searchLessons,
} from "../client/src/portfolio/course";
import {
  featured,
  lessonId,
  lessonHref,
} from "../client/src/portfolio/lessons";

test("all study cards have distinct links, four parts and a course reference", () => {
  assert.equal(subjects.length, 10);
  assert.equal(featured.length, 8);
  assert.equal(bySlug.size, all.length);
  assert.equal(chapters.flat().length, all.length);
  for (const group of chapters) {
    assert.ok(group.length > 0);
    for (const lesson of group) {
      assert.equal(bySlug.get(lessonId(lesson)), lesson);
      assert.match(lessonHref(lesson), /^\/learning\?lesson=[a-z0-9-]+$/);
      for (const value of [
        lesson.summary,
        lesson.detail,
        lesson.example,
        lesson.mistake,
        lesson.tip,
        lesson.question,
        ...lesson.choices,
        lesson.reason,
      ])
        assert.ok(value.trim(), lesson.title);
      assert.equal(new Set(lesson.choices).size, 2);
      assert.ok(lesson.choices[lesson.correct]);
      assert.match(lesson.pages, /^\d+(?:[–, ]+\d+)*$/);
      for (const page of lesson.pages.match(/\d+/g) ?? [])
        assert.ok(Number(page) > 0 && Number(page) <= 332);
    }
  }
});

test("lesson search accepts multiple terms across chapters, including new examples", () => {
  const titles = (query: string) => searchLessons(query).map(l => l.title);
  assert.ok(titles("  SLING  tension ").includes("Sling angles and tension"));
  assert.ok(titles("chain stretched").includes("Chain sling damage"));
  assert.ok(titles("253").includes("What is under the mat?"));
  assert.ok(titles("radio").length >= 2);
  assert.deepEqual(titles("nonexistentthing"), []);
});
