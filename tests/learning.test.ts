import { quickNotes } from "../client/src/portfolio/quickNotes";
import {
  practiceHref,
  examHref,
  topicHref,
  searchTopics,
  examScore,
} from "../client/src/portfolio/scenarios";
import test from "node:test";
import assert from "node:assert/strict";
import { subjects, indexCourse } from "../client/src/portfolio/courseIndex";
import { course } from "../client/src/portfolio/course";
import { featured } from "../client/src/portfolio/featured";
import { lessonHref, lessonId } from "../client/src/portfolio/lessons";
const { all, topics, chapters, bySlug, searchLessons } = indexCourse(course);

test("study cards have distinct links, four parts and a drawing or course reference", () => {
  assert.equal(subjects.length, 11);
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
      if (lesson.chapter === 11) {
        assert.ok(lesson.drawing);
        assert.equal(lesson.pages, undefined);
        continue;
      }
      assert.ok(lesson.pages);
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

test("practice links are unique and each scenario has its own exam case", () => {
  assert.equal(topics.length, 7);
  const links = [practiceHref, examHref, ...topics.map(topicHref)];
  assert.equal(new Set(links).size, links.length);
  for (const link of links) {
    assert.match(link, /^\/learning\?practice=[a-z0-9-]+$/);
  }
  for (const topic of topics) {
    assert.notEqual(topic.practice.situation, topic.exam.situation);
    for (const item of [topic.practice, topic.exam]) {
      assert.equal(new Set(item.choices).size, 3);
      assert.ok(item.choices[item.correct]);
      for (const text of [
        item.situation,
        item.question,
        ...item.choices,
        item.reason,
      ]) {
        assert.ok(text.trim(), topic.title);
      }
    }
  }
});

test("scenario search matches a topic and a detail in any order", () => {
  const ids = (query: string) => searchTopics(topics, query).map(t => t.id);
  assert.deepEqual(ids("  RADIO   roles "), ["team"]);
  assert.deepEqual(ids("landing TOOLBOX"), ["toolbox-talk"]);
  assert.deepEqual(ids("wire colour"), ["inspection"]);
  assert.deepEqual(ids("nonexistentthing"), []);
  assert.deepEqual(searchTopics(topics, ""), topics);
});

test("exam scoring uses exam answers and ignores missing answers", () => {
  const correct = topics.map(t => t.exam.correct);
  assert.equal(examScore(topics, []), 0);
  assert.equal(examScore(topics, correct), topics.length);
  assert.equal(
    examScore(
      topics,
      correct.map(i => (i + 1) % 3)
    ),
    0
  );
  assert.equal(examScore(topics, [0, 1, 0, 0, 1, 2, 0]), 6);
});

test("the drawing chapter has three linked views with searchable callouts", () => {
  const views = chapters[10];
  assert.deepEqual(
    views.map(l => l.drawing?.view),
    ["Plan", "Elevation", "Rigging"]
  );
  assert.deepEqual(views.map(lessonHref), [
    "/learning?lesson=plan-view",
    "/learning?lesson=side-elevation",
    "/learning?lesson=rigging-detail",
  ]);
  for (const lesson of views) {
    const drawing = lesson.drawing!;
    assert.equal(drawing.points.length, 4);
    assert.ok(drawing.description.trim());
    for (const { title, text, pin, target } of drawing.points) {
      assert.ok(text.trim());
      assert.ok(searchLessons(title).includes(lesson));
      for (const [x, y] of [pin, target])
        assert.ok(x > 0 && x < 440 && y > 0 && y < 310);
    }
  }
  assert.ok(searchLessons("drawing exclusion zone").includes(views[0]));
  assert.ok(searchLessons("drawing hook height").includes(views[1]));
  assert.ok(searchLessons("drawing sling angle").includes(views[2]));
});

test("public notes link to member lessons without exposing references or quiz data", () => {
  const notes = Object.values(quickNotes);
  assert.equal(notes.length, 8);
  for (const note of notes) {
    assert.deepEqual(Object.keys(note).sort(), [
      "art",
      "detail",
      "example",
      "mistake",
      "summary",
      "title",
    ]);
    assert.equal(bySlug.get(lessonId(note))?.title, note.title);
  }
});
