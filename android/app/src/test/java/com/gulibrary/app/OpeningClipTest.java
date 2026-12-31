package com.gulibrary.app;

import static org.junit.Assert.assertEquals;

import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;

import org.junit.Test;

public class OpeningClipTest {

    @Test
    public void halloweenRunsFromThe24thToThe31stOfOctober() {
        assertEquals(OpeningClip.HALLOWEEN, OpeningClip.forDate(2026, 10, 24));
        assertEquals(OpeningClip.HALLOWEEN, OpeningClip.forDate(2026, 10, 26));
        assertEquals(OpeningClip.HALLOWEEN, OpeningClip.forDate(2026, 10, 31));
        assertEquals(OpeningClip.HALLOWEEN, OpeningClip.forDate(2027, 10, 31));
    }

    @Test
    public void theDefaultClipTheDayBeforeHalloween() {
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(2026, 10, 23));
    }

    // Gú wanted the Christmas mood right after Halloween (huynh, 1/11): November and December.
    @Test
    public void christmasRunsFromTheDayAfterHalloweenToTheEndOfDecember() {
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(2026, 11, 1));
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(2026, 11, 30));
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(2026, 12, 1));
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(2026, 12, 24));
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(2026, 12, 30));
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(2025, 12, 31));
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(2027, 12, 31));
    }

    @Test
    public void tet2027RunsFromNewYearsEveToThe20thOfFebruary() {
        assertEquals(OpeningClip.TET, OpeningClip.forDate(2026, 12, 31));
        assertEquals(OpeningClip.TET, OpeningClip.forDate(2027, 1, 1));
        assertEquals(OpeningClip.TET, OpeningClip.forDate(2027, 1, 31));
        assertEquals(OpeningClip.TET, OpeningClip.forDate(2027, 2, 6));
        assertEquals(OpeningClip.TET, OpeningClip.forDate(2027, 2, 20));
    }

    @Test
    public void theDefaultClipOnceTet2027IsOver() {
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(2027, 2, 21));
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(2027, 3, 1));
    }

    @Test
    public void tetDatesBelongToOneYearOnly() {
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(2026, 2, 20));
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(2028, 1, 1));
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(2028, 2, 6));
    }

    @Test
    public void theDefaultClipFromNewYear() {
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(2026, 1, 1));
    }

    @Test
    public void eachClipPlaysItsOwnVideoAndStills() {
        assertEquals(R.raw.opening, OpeningClip.DEFAULT.video);
        assertEquals(R.drawable.opening_first, OpeningClip.DEFAULT.firstFrame);
        assertEquals(R.drawable.opening_last, OpeningClip.DEFAULT.lastFrame);
        assertEquals(R.raw.opening_halloween, OpeningClip.HALLOWEEN.video);
        assertEquals(R.drawable.opening_halloween_first, OpeningClip.HALLOWEEN.firstFrame);
        assertEquals(R.drawable.opening_halloween_last, OpeningClip.HALLOWEEN.lastFrame);
        assertEquals(R.raw.opening_noel, OpeningClip.NOEL.video);
        assertEquals(R.drawable.opening_noel_first, OpeningClip.NOEL.firstFrame);
        assertEquals(R.drawable.opening_noel_last, OpeningClip.NOEL.lastFrame);
        assertEquals(R.raw.opening_tet, OpeningClip.TET.video);
        assertEquals(R.drawable.opening_tet_first, OpeningClip.TET.firstFrame);
        assertEquals(R.drawable.opening_tet_last, OpeningClip.TET.lastFrame);
    }

    @Test
    public void theDefaultClipOnOtherDays() {
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(2026, 1, 1));
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(2026, 9, 30));
    }

    @Test
    public void forDateMatchesTheSharedCases() throws IOException {
        File cases = new File("../../src/season/season-cases.txt");
        int checked = 0;
        for (String raw : Files.readAllLines(cases.toPath(), StandardCharsets.UTF_8)) {
            String line = raw.trim();
            if (line.isEmpty()) continue;
            String[] parts = line.split("\\s+");
            String[] date = parts[0].split("-");
            assertEquals(line, clipOf(parts[1]), OpeningClip.forDate(
                    Integer.parseInt(date[0]), Integer.parseInt(date[1]), Integer.parseInt(date[2])));
            checked++;
        }
        assertEquals(16, checked);
    }

    private static OpeningClip clipOf(String season) {
        switch (season) {
            case "halloween": return OpeningClip.HALLOWEEN;
            case "noel": return OpeningClip.NOEL;
            case "tet": return OpeningClip.TET;
            case "none": return OpeningClip.DEFAULT;
            default: throw new IllegalArgumentException("unknown season " + season);
        }
    }

    @Test
    public void theHolidaySwitchOffAlwaysPicksTheDefaultClip() {
        assertEquals(OpeningClip.DEFAULT, OpeningClip.pick(2027, 2, 6, "off"));
        assertEquals(OpeningClip.DEFAULT, OpeningClip.pick(2026, 12, 24, "off"));
    }

    @Test
    public void theHolidaySwitchOnOrUnsetFollowsTheDate() {
        assertEquals(OpeningClip.TET, OpeningClip.pick(2027, 2, 6, null));
        assertEquals(OpeningClip.NOEL, OpeningClip.pick(2026, 12, 24, null));
        assertEquals(OpeningClip.DEFAULT, OpeningClip.pick(2027, 3, 1, null));
    }

    @Test
    public void holidayKeyMatchesTheJsSwitch() {
        assertEquals("holiday_decor", OpeningClip.HOLIDAY_KEY);
    }
}
