const DASHES = '[-–—―֊־~−]';
const MONTH_NAMES = '(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
const OPTIONAL_YEAR = '(?:(?:,[ \\t]*|[ \\t]+)(\\d{4}))?';
const weekTextNumericRegexp = new RegExp(`(\\d{1,2})\\/(\\d{1,2})(?:\\/(\\d{2,4}))?\\s*${DASHES}\\s*(\\d{1,2})\\/(\\d{1,2})(?:\\/(\\d{2,4}))?`);
const weekTextTwoMonthsRegexp = new RegExp(`(${MONTH_NAMES})\\.?\\s*(\\d{1,2})(?:st|nd|rd|th)?${OPTIONAL_YEAR}\\s*${DASHES}\\s*(${MONTH_NAMES})\\.?\\s*(\\d{1,2})(?:st|nd|rd|th)?${OPTIONAL_YEAR}`, 'i');
const weekTextOneMonthRegexp = new RegExp(`(${MONTH_NAMES})\\.?\\s*(\\d{1,2})(?:st|nd|rd|th)?\\s*${DASHES}\\s*(\\d{1,2})(?:st|nd|rd|th)?${OPTIONAL_YEAR}`, 'i');

function parseYear(rawYear: string | undefined): number | undefined {
    if (!rawYear) {
        return undefined;
    }
    const year = parseInt(rawYear, 10);
    return year < 100 ? 2000 + year : year;
}

function resolveStartYear(
    startMonth: Month,
    endMonth: Month,
    rawStartYear: string | undefined,
    rawEndYear: string | undefined,
): number | undefined {
    const startYear = parseYear(rawStartYear);
    if (startYear !== undefined) {
        return startYear;
    }
    const endYear = parseYear(rawEndYear);
    if (endYear !== undefined) {
        return startMonth > endMonth ? endYear - 1 : endYear;
    }
    return undefined;
}

export function weekTextToWeek(weekText: string): Week {
    const numericMatch = weekTextNumericRegexp.exec(weekText);
    if (numericMatch) {
        const startMonth: Month = parseInt(numericMatch[1], 10) as Month;
        const startDay = parseInt(numericMatch[2], 10);
        const endMonth: Month = parseInt(numericMatch[4], 10) as Month;
        const endDay = parseInt(numericMatch[5], 10);
        const startYear = resolveStartYear(startMonth, endMonth, numericMatch[3], numericMatch[6]);

        return new Week(startMonth, startDay, endMonth, endDay, startYear);
    }

    const twoMonthsMatch = weekTextTwoMonthsRegexp.exec(weekText);
    if (twoMonthsMatch) {
        const startMonth = monthEnumMap.get(twoMonthsMatch[1].toLowerCase());
        const startDay = parseInt(twoMonthsMatch[2], 10);
        const endMonth = monthEnumMap.get(twoMonthsMatch[4].toLowerCase());
        const endDay = parseInt(twoMonthsMatch[5], 10);

        if (startMonth && endMonth) {
            const startYear = resolveStartYear(startMonth, endMonth, twoMonthsMatch[3], twoMonthsMatch[6]);
            return new Week(startMonth, startDay, endMonth, endDay, startYear);
        }
    }

    const oneMonthMatch = weekTextOneMonthRegexp.exec(weekText);
    if (oneMonthMatch) {
        const startMonth = monthEnumMap.get(oneMonthMatch[1].toLowerCase());
        const startDay = parseInt(oneMonthMatch[2], 10);
        const endMonth = startMonth;
        const endDay = parseInt(oneMonthMatch[3], 10);

        if (startMonth && endMonth) {
            const startYear = resolveStartYear(startMonth, endMonth, undefined, oneMonthMatch[4]);
            return new Week(startMonth, startDay, endMonth, endDay, startYear);
        }
    }

    throw new Error(`Neither date scheme matched: "${weekText}"`);
}

export class Week {
    private readonly startMonth: Month;
    private readonly startDay: number;
    private readonly endMonth: Month;
    private readonly endDay: number;
    private readonly startYear?: number;

    constructor(startMonth: Month, startDay: number, endMonth: Month, endDay: number, startYear?: number) {
        this.startMonth = startMonth;
        this.startDay = startDay;
        this.endMonth = endMonth;
        this.endDay = endDay;
        if (startYear !== undefined) {
            this.startYear = startYear;
        }
    }

    static getDateText(month: Month, day: number): string {
        let monthString = `${month}`.padStart(2, '0');
        let dayString = `${day}`.padStart(2, '0');
        return `${monthString}/${dayString}`;
    }

    getStartDateString(): string {
        return Week.getDateText(this.startMonth, this.startDay);
    }

    getEndDateString(): string {
        return Week.getDateText(this.endMonth, this.endDay);
    }

    getStartYear(): number | undefined {
        return this.startYear;
    }
}

export enum Month {
    January = 1,
    February = 2,
    March = 3,
    April = 4,
    May = 5,
    June = 6,
    July = 7,
    August = 8,
    September = 9,
    October = 10,
    November = 11,
    December = 12,
}

// Convert text month name to enum
const monthEnumMap = new Map<string, Month>([
    ["jan", Month.January],
    ["january", Month.January],
    ["feb", Month.February],
    ["february", Month.February],
    ["mar", Month.March],
    ["march", Month.March],
    ["apr", Month.April],
    ["april", Month.April],
    ["may", Month.May],
    ["jun", Month.June],
    ["june", Month.June],
    ["jul", Month.July],
    ["july", Month.July],
    ["aug", Month.August],
    ["august", Month.August],
    ["sep", Month.September],
    ["sept", Month.September],
    ["september", Month.September],
    ["oct", Month.October],
    ["october", Month.October],
    ["nov", Month.November],
    ["november", Month.November],
    ["dec", Month.December],
    ["december", Month.December],
]);
