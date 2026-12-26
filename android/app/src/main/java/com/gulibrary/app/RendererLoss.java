package com.gulibrary.app;

final class RendererLoss {
    private boolean pendingRebuild;

    boolean reportAndRebuildNow(boolean appVisible) {
        if (!appVisible) pendingRebuild = true;
        return appVisible;
    }

    boolean takePendingRebuild() {
        boolean pending = pendingRebuild;
        pendingRebuild = false;
        return pending;
    }
}
