import {describe, expect, test} from '@jest/globals';
import {Month, Week, weekTextToWeek} from "./dates";

const JULY_TEST_CASES = [
    "\"Train for Life” Programming: July 7 – July 12 ",
    "\"Train for Life” Programming: July 7th – July 12th ",
    "\"Train for Life” Programming: July 7th – July 12th",
    "July 7th – July 12th",
    " 07/07 - 07/12",
    "dfasdfasdf07/07 - 07/12asdfasdf",
    "J7/07 - 07/12th!!!",
    "7/7 - 7/12",
    "&nbsp;July 7th – July 12th<div>",
    // Different dashes
    "July 7th ־ July 12th",
    "July 7th ֊ July 12th",
    "July 7th ־ July 12th",
    "July 7th - July 12th",
    "July 7 — July 12",
    "July 7 - 12",
    "July 7th - 12th",
];

const AUG_SEPT_TEST_CASES = [
    "Programming: August 31- September 7th",
    "August 31st - September 7th",
    "Aug 31 - Sept 7",
    "Aug. 31 - Sept. 7th",
    "08/31 - 09/07",
    "8/31-9/7",
    "AUGUST 31- SEPTEMBER 7TH",
    `THE WEEK’S MISSION 
"TRAIN FOR LIFE” Philosophy 
Lift & Move Method 
Programming: August 31- September 7th 
MONDAY — UPPER BODY ENERGY 
FOCUS: CHEST & BICEPS`,
];

const EXPECTED_JULY_WEEK = new Week(
    Month.July, 7,
    Month.July, 12);

const EXPECTED_AUG_SEPT_WEEK = new Week(
    Month.August, 31,
    Month.September, 7);

const NOV_TEST_CASES = [
    "NOVEMBER 9–15, 2026",
    `THE CAV — WEEKLY MISSION
YOUR WEEK.
YOUR MISSION.
Train for Life Philosophy
Lift & Move Method
NOVEMBER 9–15, 2026
Pick your days. Reserve your classes. Your next win starts when you show up.
MONDAY • NOV 9`,
    "THE CAV — WEEKLY MISSIONYOUR WEEK.YOUR MISSION.Train for Life PhilosophyLift & Move MethodNOVEMBER 9–15, 2026Pick your days.",
];

const EXPECTED_NOV_WEEK = new Week(
    Month.November, 9,
    Month.November, 15,
    2026);

const DEC_JAN_TEST_CASES = [
    "DEC 28, 2026 – JAN 3, 2027",
    "Dec 28, 2026 - Jan 3, 2027",
    "Dec. 28th, 2026 — Jan. 3rd, 2027",
    "DEC 28 2026 – JAN 3 2027",
    "DEC 28 – JAN 3, 2027",
    "12/28/2026 - 1/3/2027",
    "12/28/26 - 01/03/27",
    `THE CAV — WEEKLY MISSION
YOUR WEEK. YOUR MISSION.
DEC 28, 2026 – JAN 3, 2027
“TRAIN FOR LIFE” Philosophy | Lift & Move Method
MONDAY — DEC 28
Pull Strength & Endurance
FOCUS: BACK, BICEPS, CARDIOVASCULAR ENDURANCE`,
];

const EXPECTED_DEC_JAN_WEEK = new Week(
    Month.December, 28,
    Month.January, 3,
    2026);

describe('dates', () => {
    test.each(JULY_TEST_CASES)(
        'should parse July week text %s',
        (weekText) => {
            expect(weekTextToWeek(weekText)).toEqual(EXPECTED_JULY_WEEK);
        });

    test.each(AUG_SEPT_TEST_CASES)(
        'should parse Aug/Sept week text %s',
        (weekText) => {
            expect(weekTextToWeek(weekText)).toEqual(EXPECTED_AUG_SEPT_WEEK);
        });

    test.each(NOV_TEST_CASES)(
        'should parse Nov week text %s',
        (weekText) => {
            expect(weekTextToWeek(weekText)).toEqual(EXPECTED_NOV_WEEK);
        });

    test.each(DEC_JAN_TEST_CASES)(
        'should parse Dec/Jan cross-year week text %s',
        (weekText) => {
            expect(weekTextToWeek(weekText)).toEqual(EXPECTED_DEC_JAN_WEEK);
        });
});

