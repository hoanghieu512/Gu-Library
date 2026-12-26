package com.gulibrary.app;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public class RendererLossTest {

    @Test
    public void aLossOnScreenIsReportedAndRebuiltAtOnce() {
        RendererLoss loss = new RendererLoss();
        assertTrue(loss.reportAndRebuildNow(true));
        assertFalse(loss.takePendingRebuild());
    }

    @Test
    public void aLossInTheBackgroundStaysSilentUntilTheAppIsBack() {
        RendererLoss loss = new RendererLoss();
        assertFalse(loss.reportAndRebuildNow(false));
        assertTrue(loss.takePendingRebuild());
    }

    @Test
    public void aBackgroundLossIsRebuiltOnlyOnce() {
        RendererLoss loss = new RendererLoss();
        loss.reportAndRebuildNow(false);
        loss.reportAndRebuildNow(false);
        assertTrue(loss.takePendingRebuild());
        assertFalse(loss.takePendingRebuild());
    }

    @Test
    public void nothingToRebuildWithoutALoss() {
        assertFalse(new RendererLoss().takePendingRebuild());
    }
}
