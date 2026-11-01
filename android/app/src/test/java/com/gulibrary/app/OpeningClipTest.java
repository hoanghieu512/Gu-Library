package com.gulibrary.app;

import static org.junit.Assert.assertEquals;

import org.junit.Test;

public class OpeningClipTest {

    @Test
    public void halloweenRunsFromThe24thToThe31stOfOctober() {
        assertEquals(OpeningClip.HALLOWEEN, OpeningClip.forDate(10, 24));
        assertEquals(OpeningClip.HALLOWEEN, OpeningClip.forDate(10, 26));
        assertEquals(OpeningClip.HALLOWEEN, OpeningClip.forDate(10, 31));
    }

    @Test
    public void theDefaultClipTheDayBeforeHalloween() {
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(10, 23));
    }

    // Gú wanted the Christmas mood right after Halloween (huynh, 1/11): November and December.
    @Test
    public void christmasRunsFromTheDayAfterHalloweenToTheEndOfDecember() {
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(11, 1));
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(11, 30));
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(12, 1));
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(12, 24));
        assertEquals(OpeningClip.NOEL, OpeningClip.forDate(12, 31));
    }

    @Test
    public void theDefaultClipFromNewYear() {
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(1, 1));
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
    }

    @Test
    public void theDefaultClipOnOtherDays() {
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(1, 1));
        assertEquals(OpeningClip.DEFAULT, OpeningClip.forDate(9, 30));
    }
}
