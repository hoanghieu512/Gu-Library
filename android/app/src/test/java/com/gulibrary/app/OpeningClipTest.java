package com.gulibrary.app;

import static org.junit.Assert.assertEquals;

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
}
